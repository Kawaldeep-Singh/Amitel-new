"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, Gauge, Phone, Rocket, ShieldCheck } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Container } from "@/components/ui/Container";
import { industryIcons } from "@/components/ui/industryIcons";
import { contact } from "@/data/home";
import { clientConnect, clientHero, clientIndustries, clientWhy } from "@/data/client";
import { gsap } from "@/lib/gsap";
import { scrollWithLenis } from "@/lib/smoothScroll";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

/* Every visible string comes from the client brief (src/data/client.ts). */
const [delivery, uptime, , , speeds] = clientWhy.points;

/* "99.95% Guaranteed Uptime" → "99.95%" + "Guaranteed Uptime" */
const uptimeValue = uptime.split(" ")[0];
const uptimeLabel = uptime.slice(uptimeValue.length + 1);
const uptimeNumber = Number.parseFloat(uptimeValue);

/** Home hero: full-bleed skyline photo, client headline on the left, three glass "Why Amitel?" cards linked by a fiber line, industries ticker below. */
/* The first line of the title without its last word ("for"), which joins the red line on phones. */
const titleLead = clientHero.h1Lines.before.slice(0, clientHero.h1Lines.before.lastIndexOf(" "));
const titleJoin = clientHero.h1Lines.before.slice(clientHero.h1Lines.before.lastIndexOf(" ") + 1);

export function HeroSkyline() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const section = root.current;
    if (!section) return;
    const q = gsap.utils.selector(section);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .fromTo(q("[data-sky-bg]"), { scale: 1.18 }, { scale: 1, duration: 2.6, ease: "power3.out" }, 0)
        .fromTo(q("[data-hero-line]"), { autoAlpha: 0, yPercent: 110 }, { autoAlpha: 1, yPercent: 0, duration: 1.15, stagger: 0.1 }, 0.15)
        .from(q("[data-sky-swoosh]"), { drawSVG: "0%", duration: 1.1, ease: "power3.inOut" }, 0.9)
        .fromTo(q("[data-hero-fade]"), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.09 }, 0.55)
        .fromTo(q("[data-hero-card]"), { autoAlpha: 0, x: 48 }, { autoAlpha: 1, x: 0, duration: 1.1, stagger: 0.14 }, 0.7)
        .from(q("[data-sky-fiber]"), { scaleY: 0, transformOrigin: "top center", duration: 1.2, ease: "power2.inOut" }, 0.8)
        .from(q("[data-sky-bar]"), { scaleX: 0, transformOrigin: "left center", duration: 1.3, ease: "power3.out" }, 1.2);

      /* Uptime count-up */
      const counter = q("[data-sky-count]")[0] as HTMLElement | undefined;
      if (counter) {
        const state = { value: 0 };
        const render = () => { counter.textContent = `${state.value.toFixed(2)}%`; };
        render();
        intro.to(state, { value: uptimeNumber, duration: 1.8, ease: "power2.out", onUpdate: render }, 1);
      }

      /* Scroll depth: photo drifts slower than the copy. Set up on the first scroll, so it costs nothing while the page loads. */
      let depth: gsap.core.Tween[] = [];
      const addDepth = () => {
        depth = [
          gsap.to(q("[data-sky-bg]"), { yPercent: 10, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.6 } }),
          gsap.to(q("[data-sky-copy]"), { y: -40, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.6 } }),
        ];
      };
      if (window.scrollY > 0) addDepth();
      else window.addEventListener("scroll", addDepth, { once: true, passive: true });

      return () => {
        window.removeEventListener("scroll", addDepth);
        depth.forEach((tween) => { tween.scrollTrigger?.kill(); tween.kill(); });
        if (counter) counter.textContent = uptimeValue;
      };
    });

    /* Cards follow the pointer a little, desktop only */
    mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine) and (min-width: 1024px)", () => {
      const layers = (q("[data-depth]") as HTMLElement[]).map((element) => ({
        depth: Number(element.dataset.depth),
        x: gsap.quickTo(element, "x", { duration: 1, ease: "power3" }),
        y: gsap.quickTo(element, "y", { duration: 1, ease: "power3" }),
      }));
      const onMove = (event: PointerEvent) => {
        const bounds = section.getBoundingClientRect();
        const nx = (event.clientX - bounds.left) / bounds.width - 0.5;
        const ny = (event.clientY - bounds.top) / bounds.height - 0.5;
        layers.forEach((layer) => { layer.x(nx * layer.depth); layer.y(ny * layer.depth); });
      };
      const onLeave = () => layers.forEach((layer) => { layer.x(0); layer.y(0); });
      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
      return () => {
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => mm.revert();
  }, { scope: root });

  const goToContact = () => scrollWithLenis("#feasibility", { offset: -96 });

  return <section id="hero" ref={root} className="hero-sky relative isolate flex flex-col overflow-hidden bg-amitel-ink text-white lg:min-h-[calc(100svh-7rem)]">
    {/* Photo + tint */}
    <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
      <div data-sky-bg className="absolute -inset-y-[8%] inset-x-0">
        <Image src="/images/stock/building.jpg" alt="" fill preload fetchPriority="high" quality={60} sizes="100vw" className="object-cover object-[70%_center] opacity-70 saturate-[.7]" />
      </div>
    </div>
    <div aria-hidden="true" className="hero-sky-tint absolute inset-0 -z-10" />
    <div aria-hidden="true" className="hero-sky-lines pointer-events-none absolute inset-0 -z-10" />

    <Container className="grid flex-1 items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-16">
      {/* Copy */}
      <div data-sky-copy className="relative z-10 lg:col-span-7">
        {/* Phones: three lines that never wrap, "for" moves down to the red line; larger screens keep the brief's lines. */}
        <h1 aria-label={clientHero.h1} className="t-title-long max-sm:whitespace-nowrap max-sm:text-[clamp(1.75rem,8.6vw,2.3rem)]">
          <span aria-hidden="true" className="block overflow-hidden pb-[0.06em]"><span data-hero-line className="block">{titleLead}<span className="max-sm:hidden"> {titleJoin}</span></span></span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.2em]">
            <span data-hero-line className="relative inline-block"><span className="sm:hidden">{titleJoin} </span><span className="t-accent t-accent-light relative inline-block">
              {clientHero.h1Lines.accent}
              <svg viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-[0.14em] left-0 h-[0.16em] w-full overflow-visible">
                <path data-sky-swoosh d="M2 10 C 70 2, 170 2, 298 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </span></span>
          </span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.1em]"><span data-hero-line className="block text-white/90">{clientHero.h1Lines.after}</span></span>
        </h1>

        <h2 data-hero-fade className="t-lead mt-6 max-w-xl font-normal text-white/75">{clientHero.h2}</h2>

        <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-3 max-sm:flex-nowrap max-sm:gap-2 sm:gap-4">
          <button type="button" onClick={goToContact} className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-amitel-red px-7 text-base font-semibold text-white shadow-[0_10px_40px_-8px_rgba(229,25,36,.7)] transition hover:bg-[#f0202b] focus-visible:outline-white max-sm:h-12 max-sm:flex-1 max-sm:justify-center max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[clamp(0.8125rem,3.7vw,0.9375rem)]">
            {clientConnect.title}<ArrowRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <a href={contact.phoneHref} className="inline-flex h-14 items-center gap-2.5 rounded-full border border-white/20 bg-white/[.04] px-6 text-base font-semibold text-white/90 backdrop-blur transition hover:border-white/45 hover:bg-white/10 hover:text-white max-sm:h-12 max-sm:flex-1 max-sm:justify-center max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[clamp(0.8125rem,3.7vw,0.9375rem)]">
            <Phone size={16} aria-hidden="true" />{contact.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Why-Amitel cards linked by a fiber line */}
      <ul className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 lg:gap-5 lg:pl-10 xl:pl-14">
        <span aria-hidden="true" data-sky-fiber className="hero-sky-fiber absolute bottom-10 left-3 top-10 hidden w-px lg:block xl:left-5" />

        <li data-depth="-18" className="col-span-2 sm:col-span-1 lg:mr-10">
          <div data-hero-card className="hero-sky-card hero-sky-float relative h-full rounded-2xl p-4 sm:p-5">
            <span aria-hidden="true" className="hero-sky-node hidden lg:block" />
            <div className="flex items-center justify-between">
              <ShieldCheck size={20} aria-hidden="true" className="text-red-300" />
              <span aria-hidden="true" className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" /><span className="relative size-2 rounded-full bg-emerald-400" /></span>
            </div>
            <p className="mt-4 flex flex-col">
              <span data-sky-count className="t-stat">{uptimeValue}</span>
              <span className="t-small mt-1 text-white/70">{uptimeLabel}</span>
            </p>
            <div aria-hidden="true" className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"><div data-sky-bar className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-300" style={{ width: `${uptimeNumber}%` }} /></div>
          </div>
        </li>

        <li data-depth="-30" className="lg:mr-0">
          <div data-hero-card className="hero-sky-card hero-sky-float relative h-full rounded-2xl p-4 sm:p-5 [animation-delay:-2s]">
            <span aria-hidden="true" className="hero-sky-node hidden lg:block" />
            <Gauge size={20} aria-hidden="true" className="text-red-300" />
            <p className="t-h4 mt-3 sm:mt-4">{speeds}</p>
            <div aria-hidden="true" className="mt-4 hidden h-9 items-end gap-[3px] sm:flex">
              {[30, 55, 40, 75, 60, 90, 70, 100, 82, 95, 65, 88, 72, 96, 58, 84].map((height, index) => <span key={index} className="hero-sky-eq flex-1 rounded-t-full bg-gradient-to-t from-amitel-red to-[#ff6b71]" style={{ height: `${height}%`, animationDelay: `${index * -0.17}s` }} />)}
            </div>
          </div>
        </li>

        <li data-depth="-22" className="lg:mr-16">
          <div data-hero-card className="hero-sky-card hero-sky-float relative h-full rounded-2xl p-4 sm:p-5 [animation-delay:-4s]">
            <span aria-hidden="true" className="hero-sky-node hidden lg:block" />
            <Rocket size={20} aria-hidden="true" className="text-red-300" />
            <p className="t-h4 mt-3 sm:mt-4">{delivery}</p>
            <div aria-hidden="true" className="mt-4 hidden items-center gap-2 sm:flex">
              {[0, 1, 2].map((step) => <span key={step} className="flex flex-1 items-center gap-2"><span className="size-2.5 shrink-0 rounded-full bg-amitel-red shadow-[0_0_12px_rgba(229,25,36,.8)]" />{step < 2 && <span className="h-px flex-1 bg-gradient-to-r from-amitel-red/80 to-white/15" />}</span>)}
            </div>
          </div>
        </li>
      </ul>
    </Container>

    {/* Industries ticker */}
    <div data-hero-fade className="relative border-t border-white/10 bg-[#070d18]/60 backdrop-blur-md">
      <div className="flex items-center">
        <p className="relative z-10 hidden shrink-0 items-center gap-3 self-stretch border-r border-white/10 bg-[#070d18]/80 px-6 text-xs font-semibold uppercase tracking-[.18em] text-white/55 md:flex lg:px-10">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-amitel-red" />{clientIndustries.title}
        </p>
        <div className="marquee relative min-w-0 flex-1 overflow-hidden">
          <div className="marquee-track flex w-max">
            {[false, true].map((copy) => <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0 items-center">
              {clientIndustries.items.map((name, index) => {
                const Icon = industryIcons[index];
                return <li key={name} className="flex items-center gap-2.5 px-7 py-5 text-sm font-medium text-white/75"><Icon size={16} aria-hidden="true" className="text-red-300" />{name}</li>;
              })}
            </ul>)}
          </div>
        </div>
      </div>
    </div>
  </section>;
}
