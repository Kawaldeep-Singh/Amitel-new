"use client";

import { useRef } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/Container";
import { industryIcons } from "@/components/ui/industryIcons";
import { contact } from "@/data/home";
import { clientConnect, clientHero, clientIndustries, clientWhy } from "@/data/client";
import { buildStrands, drawFiber, type FiberLayout, type FiberState } from "@/lib/fiberField";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollWithLenis } from "@/lib/smoothScroll";

gsap.registerPlugin(useGSAP);

/* Same strings as the V1 hero, all from the client brief (src/data/client.ts). */
const [delivery, uptime, , , speeds] = clientWhy.points;

/* Each point is set on two lines; joined, the lines are exactly the client's sentence. */
const breakBefore = (text: string, word: string) => {
  const at = text.indexOf(` ${word}`);
  return { full: text, first: text.slice(0, at), rest: text.slice(at + 1) };
};
const points = [breakBefore(uptime, "Guaranteed"), breakBefore(speeds, "Speeds"), breakBefore(delivery, "in")];
const uptimeNumber = Number.parseFloat(uptime);

const CYCLE_SECONDS = 2.4;

/** V2 hero: one live fiber cable passes the three "Why Amitel?" points and fans out to the industries served. */
export function HeroFiber() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useGSAP(() => {
    const section = root.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!section || !canvas || !context) return;
    const q = gsap.utils.selector(section);
    const rows = q("[data-fiber-row]") as HTMLElement[];
    const collars = q("[data-fiber-collar]") as HTMLElement[];

    const state: FiberState = { progress: 0, glow: Object.fromEntries(rows.map((_, i) => [i, 0])), pointer: { x: 0, y: 0, force: 0 } };
    let layout: FiberLayout = { width: 0, height: 0, ends: [], collars: [], vertical: false };
    let strands = buildStrands(layout);
    let time = 0;
    const draw = () => drawFiber(context, layout, strands, state, time);

    const measure = () => {
      const box = section.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const middle = (element: Element) => {
        const rect = element.getBoundingClientRect();
        return { x: rect.left - box.left + rect.width / 2, y: rect.top - box.top + rect.height / 2 };
      };
      layout = {
        width: box.width,
        height: box.height,
        ends: rows.map((row) => middle(row.querySelector("[data-fiber-end]") ?? row)),
        collars: collars.map(middle),
        vertical: !window.matchMedia("(min-width: 1024px)").matches,
      };
      canvas.width = Math.round(box.width * ratio);
      canvas.height = Math.round(box.height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      strands = buildStrands(layout);
      draw();
    };

    let active = -1;
    const light = (index: number, duration = 0.6) => {
      if (index === active) return;
      active = index;
      rows.forEach((row, i) => { row.toggleAttribute("data-active", i === index); });
      gsap.to(state.glow, { ...Object.fromEntries(rows.map((_, i) => [i, i === index ? 1 : 0])), duration, ease: "power2.out", overwrite: true, onUpdate: draw });
    };

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      state.progress = 1;
      light(0, 0);
      const enters = rows.map((row, index) => {
        const onEnter = () => light(index, 0);
        row.addEventListener("pointerenter", onEnter);
        return () => row.removeEventListener("pointerenter", onEnter);
      });
      return () => enters.forEach((off) => off());
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .fromTo(q("[data-hero-line]"), { autoAlpha: 0, yPercent: 110 }, { autoAlpha: 1, yPercent: 0, duration: 1.2, stagger: 0.1 }, 0.1)
        .fromTo(q("[data-hero-fade]"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.5);

      /* Light the industries one by one; pointing at one holds it. */
      let held = false;
      const next = () => { if (!held) light((active + 1) % rows.length); cycle.restart(true); };
      const cycle = gsap.delayedCall(CYCLE_SECONDS, next).pause();

      /* The cable is pulled in, each point appears as it passes, then the industries connect. */
      const counter = q("[data-fiber-count]")[0] as HTMLElement | undefined;
      const count = { value: 0 };
      const finalCount = counter?.textContent ?? "";
      const cable = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: { trigger: q("[data-fiber-points]")[0], start: "top 95%", once: true },
        onComplete: () => { if (!held) light(0); cycle.restart(true); },
      });
      cable
        .to(state, { progress: 1, duration: 2.3, ease: "power2.inOut" }, 0.3)
        .fromTo(q("[data-fiber-clamp]"), { autoAlpha: 0, scale: 0.2 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: "back.out(2.4)", stagger: 0.24 }, 0.85)
        .fromTo(q("[data-fiber-point]"), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.24 }, 0.9)
        .fromTo(q("[data-fiber-label]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 1.7)
        .fromTo(q("[data-fiber-name]"), { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.8, stagger: 0.07 }, 1.8);
      if (counter) {
        cable.fromTo(count, { value: 0 }, { value: uptimeNumber, duration: 1.5, ease: "power2.out", onUpdate: () => { counter.textContent = `${count.value.toFixed(2)}%`; } }, 0.9);
      }

      /* Draw only while the hero is on screen. */
      const tick = (_: number, delta: number) => { time += Math.min(delta, 50) / 1000; draw(); };
      const visible = ScrollTrigger.create({
        trigger: section, start: "top bottom", end: "bottom top",
        onToggle: ({ isActive }) => { gsap.ticker.remove(tick); if (isActive) gsap.ticker.add(tick); },
      });
      if (visible.isActive) { gsap.ticker.remove(tick); gsap.ticker.add(tick); }

      const offs = rows.map((row, index) => {
        const onEnter = (event: PointerEvent) => { if (event.pointerType === "mouse") { held = true; light(index, 0.3); } };
        const onLeave = () => { held = false; };
        row.addEventListener("pointerenter", onEnter);
        row.addEventListener("pointerleave", onLeave);
        return () => { row.removeEventListener("pointerenter", onEnter); row.removeEventListener("pointerleave", onLeave); };
      });

      /* Strands part around the mouse and spring back. */
      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const box = section.getBoundingClientRect();
        const x = event.clientX - box.left, y = event.clientY - box.top;
        if (state.pointer.force < 0.05) Object.assign(state.pointer, { x, y });
        gsap.to(state.pointer, { x, y, force: 1, duration: 0.5, ease: "power3.out", overwrite: true });
      };
      const onOut = () => gsap.to(state.pointer, { force: 0, duration: 1.4, ease: "elastic.out(1, 0.35)", overwrite: true });
      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onOut);

      return () => {
        gsap.ticker.remove(tick);
        cycle.kill();
        offs.forEach((off) => off());
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onOut);
        if (counter) counter.textContent = finalCount;
      };
    });

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    /* Row positions shift when the web fonts arrive, even if the section keeps its height. */
    document.fonts?.ready.then(measure);
    return () => { observer.disconnect(); mm.revert(); };
  }, { scope: root });

  const goToContact = () => scrollWithLenis("#feasibility", { offset: -96 });

  return <section id="hero" ref={root} className="hero-fiber-v2 relative isolate overflow-hidden text-amitel-ink">
    <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full" />

    <Container className="hero-fiber-grid grid grid-cols-[minmax(0,1fr)] gap-y-10 pb-20 pt-12 sm:pt-16 lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-10 lg:gap-y-0 lg:pb-24 lg:pt-14">
      <div className="flex flex-col">
        <div className="lg:my-auto">
          <h1 aria-label={clientHero.h1} className="t-title-long max-sm:text-[clamp(1.5rem,7.9vw,2.3rem)] md:max-lg:text-[3.4rem]">
            <span aria-hidden="true" className="block overflow-hidden pb-[0.08em]"><span data-hero-line className="block">{clientHero.h1Lines.before}</span></span>
            <span aria-hidden="true" className="block overflow-hidden pb-[0.08em]"><span data-hero-line className="t-accent block">{clientHero.h1Lines.accent}</span></span>
            <span aria-hidden="true" className="block overflow-hidden pb-[0.1em]"><span data-hero-line className="block">{clientHero.h1Lines.after}</span></span>
          </h1>

          <h2 data-hero-fade className="t-lead mt-5 max-w-[34rem] font-normal text-slate-600">{clientHero.h2}</h2>

          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <button type="button" onClick={goToContact} className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-amitel-red px-7 text-base font-semibold text-white transition-colors hover:bg-amitel-red-dark">
              {clientConnect.title}<ArrowRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <a href={contact.phoneHref} className="inline-flex h-14 items-center gap-2.5 rounded-full border border-amitel-navy/20 bg-white px-6 text-base font-semibold text-amitel-navy transition-colors hover:border-amitel-navy">
              <Phone size={16} aria-hidden="true" />{contact.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Three points along the cable */}
        <ul data-fiber-points className="hero-fiber-points mt-24 grid gap-9 md:max-lg:pl-[20%] lg:mt-10 lg:max-w-[46rem] lg:grid-cols-3 lg:gap-6">
          {points.map((point, index) => <li key={point.full} className="flex items-center gap-6 lg:block">
            <span data-fiber-collar aria-hidden="true" className="flex w-10 shrink-0 justify-center lg:h-20 lg:w-3 lg:items-center">
              <span data-fiber-clamp className="hero-fiber-clamp" />
            </span>
            <p data-fiber-point className="flex flex-col">
              <span data-fiber-count={index === 0 || undefined} className="t-h3 whitespace-nowrap tabular-nums">{point.first}</span>{" "}
              <span className="t-small text-slate-600">{point.rest}</span>
            </p>
          </li>)}
        </ul>
      </div>

      {/* Where the strands end */}
      <div className="flex flex-col pl-[3.25rem] md:max-lg:pl-[calc(20%+4.5rem)] lg:pl-0">
        <p data-fiber-label className="t-small pl-[1.7rem] font-semibold text-slate-600 lg:pl-9">{clientIndustries.title}</p>
        <ul className="mt-3 flex flex-1 flex-col lg:mt-2 lg:justify-between">
          {clientIndustries.items.map((name, index) => {
            const Icon = industryIcons[index];
            return <li key={name} data-fiber-row className="hero-fiber-row flex items-center gap-3.5 py-2.5 lg:gap-5 lg:py-2">
              <span data-fiber-end aria-hidden="true" className="hero-fiber-end" />
              <span data-fiber-name className="flex items-center gap-3">
                <Icon size={19} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                <span className="t-h4 max-sm:text-base md:max-lg:text-[1.375rem] lg:whitespace-nowrap">{name}</span>
              </span>
            </li>;
          })}
        </ul>
      </div>
    </Container>
  </section>;
}
