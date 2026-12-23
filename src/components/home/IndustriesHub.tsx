"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/Container";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { industryIcons } from "@/components/ui/industryIcons";
import { clientIndustries } from "@/data/client";
import { gsap } from "@/lib/gsap";
import { useNear } from "@/hooks/useNear";

gsap.registerPlugin(useGSAP);

/* Hub-and-spoke diagram: Amitel in the middle, the eight client industries on a ring, joined by fiber lines. */
const SIZE = 600;
const CENTER = SIZE / 2;
const RADIUS = 228;
const nodes = clientIndustries.items.map((name, index) => {
  const angle = (index / clientIndustries.items.length) * Math.PI * 2 - Math.PI / 2;
  const x = CENTER + Math.cos(angle) * RADIUS;
  const y = CENTER + Math.sin(angle) * RADIUS;
  return { name, x, y, left: `${(x / SIZE) * 100}%`, top: `${(y / SIZE) * 100}%` };
});

const AUTOPLAY_MS = 2600;

/** V1 "Industries We Serve": an interactive list on the left, a live network map on the right. Client copy only. */
export function IndustriesHub() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const [slider, setSlider] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  /* One highlight that glides to the active row instead of each row lighting up on its own. */
  const near = useNear(root);

  useLayoutEffect(() => {
    if (!near) return;
    const measure = () => {
      /* Only the <li> rows: the highlight itself is also a child of the list. */
      const item = list.current?.querySelectorAll<HTMLElement>(":scope > li")[active];
      if (item) setSlider({ x: item.offsetLeft, y: item.offsetTop, w: item.offsetWidth, h: item.offsetHeight });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active, near]);

  /* Autoplay through the industries while the section is on screen and nobody is interacting with it. */
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setSeen(true);
    }, { threshold: 0.25 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (hold || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    /* Restart the countdown whenever the active industry changes, so a click gets a full turn. */
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % nodes.length), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, hold, visible]);

  useGSAP(() => {
    if (!near) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      const trigger = { trigger: root.current, start: "top 70%", once: true };
      gsap.from(q("[data-ind-item]"), { autoAlpha: 0, x: -24, duration: 0.8, stagger: 0.06, ease: "expo.out", scrollTrigger: trigger });
      gsap.from(q("[data-ind-hub]"), { scale: 0.6, autoAlpha: 0, duration: 1.1, ease: "back.out(1.6)", scrollTrigger: trigger });
      gsap.from(q("[data-ind-spoke]"), { attr: { "stroke-dashoffset": 1 }, duration: 1, stagger: 0.07, delay: 0.2, ease: "power2.out", scrollTrigger: trigger });
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [near] });

  /* Pause only while the pointer (or focus) is on one industry; elsewhere the tour keeps playing. */
  const select = (index: number) => { setActive(index); setHold(true); };
  const release = () => setHold(false);

  /* Less padding on desktop: the map has empty space of its own, so the visible gap matches the other sections. */
  return <section id="industries" ref={root} className="ind-hub relative isolate overflow-hidden section-gap bg-amitel-ink text-white lg:py-6">
    <div aria-hidden="true" className="ind-hub-grid pointer-events-none absolute inset-0 -z-10" />
    <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
      {/* Heading + list */}
      <div className="lg:col-span-5">
        <h2 className="t-h2 max-lg:text-center"><AccentTitle title={clientIndustries.title} accent="We Serve" light /></h2>
        <p className="t-lead mt-3 max-w-md text-white/65 max-lg:mx-auto max-lg:text-center">{clientIndustries.text}</p>

        <ul ref={list} className="relative mt-7 grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
          {slider && <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 overflow-hidden rounded-xl border border-amitel-red/50 bg-white/[.07] shadow-[0_10px_40px_-12px_rgb(229_25_36/.45)] transition-[transform,width,height] duration-[450ms] ease-[cubic-bezier(.22,1,.36,1)]" style={{ transform: `translate(${slider.x}px, ${slider.y}px)`, width: slider.w, height: slider.h }}>
            <span className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-amitel-red" />
            {/* Countdown to the next industry */}
            <span key={`${active}-${hold}`} className={`ind-hub-progress absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-amitel-red to-[#ff6b71] ${hold || !visible ? "opacity-0" : ""}`} style={{ animationDuration: `${AUTOPLAY_MS}ms` }} />
          </span>}
          {nodes.map((node, index) => {
            const Icon = industryIcons[index];
            const isActive = index === active;
            return <li key={node.name} data-ind-item>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => select(index)}
                onPointerEnter={() => select(index)}
                onPointerLeave={release}
                onFocus={() => select(index)}
                onBlur={release}
                className={`group relative flex w-full items-center gap-4 rounded-xl px-4 py-2.5 text-left [@media(max-height:780px)]:py-1.5 `}
              >
                <span aria-hidden="true" className={`font-mono text-xs transition-colors ${isActive ? "text-amitel-red" : "text-white/35"}`}>{String(index + 1).padStart(2, "0")}</span>
                <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-500 ${isActive ? "bg-amitel-red text-white" : "bg-white/[.06] text-red-300"}`}><Icon size={16} aria-hidden="true" /></span>
                <span className={`flex-1 font-display text-base font-semibold transition-colors duration-300 ${isActive ? "text-white" : "text-white/65 group-hover:text-white"}`}>{node.name}</span>
                <ArrowRight size={16} aria-hidden="true" className={`shrink-0 transition-all duration-300 ${isActive ? "translate-x-0 text-amitel-red opacity-100" : "-translate-x-2 opacity-0"}`} />
              </button>
            </li>;
          })}
        </ul>
      </div>

      {/* Network map (decorative: the list above carries the same content) */}
      {/* Sized by the viewport height on desktop so the whole section fits on one screen. */}
      <div aria-hidden="true" className="relative mx-auto w-full max-w-[560px] lg:col-span-7 lg:-mr-6 lg:w-[min(calc(100%+3rem),calc(100svh-9.5rem))] lg:max-w-none lg:justify-self-end xl:-mr-12">
        <div className="relative aspect-square w-full">
          <div className="ind-hub-ring absolute inset-[6%] rounded-full" />
          <div className="ind-hub-ring ind-hub-ring-spin absolute inset-[18%] rounded-full" />
          <div className="ind-hub-glow absolute inset-[28%] rounded-full" />
          {/* A spark orbiting the outer ring */}
          <div className="ind-hub-orbit absolute inset-[6%]"><span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6b71] shadow-[0_0_14px_3px_rgb(255_90_97/.8)]" /></div>

          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full overflow-visible">
            {nodes.map((node, index) => <g key={node.name}>
              <line data-ind-spoke x1={CENTER} y1={CENTER} x2={node.x} y2={node.y} pathLength={1} strokeDasharray="1" strokeDashoffset="0" stroke={index === active ? "#e51924" : "rgb(255 255 255 / .12)"} strokeWidth={index === active ? 2.5 : 1} className="transition-[stroke,stroke-width] duration-500" />
              {/* Quiet data traffic on every other line */}
              {index !== active && <line x1={CENTER} y1={CENTER} x2={node.x} y2={node.y} pathLength={100} className="ind-hub-idle" stroke="rgb(255 255 255 / .35)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 22" style={{ animationDelay: `${index * -0.4}s` }} />}
              {/* Light pulse travelling from the hub to the active industry */}
              {index === active && <line key={`flow-${active}`} x1={CENTER} y1={CENTER} x2={node.x} y2={node.y} pathLength={100} className="ind-hub-flow" stroke="#ff8a8f" strokeWidth="3" strokeLinecap="round" strokeDasharray="12 100" />}
            </g>)}
          </svg>

          {/* Hub */}
          <div data-ind-hub className="absolute left-1/2 top-1/2 flex size-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#0d1626] bg-white shadow-[0_0_0_10px_rgb(229_25_36/.08),0_0_90px_-6px_rgb(229_25_36/.6)]">
            <span className="ind-hub-pulse absolute inset-0 rounded-full border border-amitel-red/60" />
            <span className="ind-hub-pulse absolute inset-0 rounded-full border border-amitel-red/60 [animation-delay:1.3s]" />
            <Image src="/images/logo/amitel-wordmark.webp" alt="" width={1200} height={348} sizes="160px" className="relative h-auto w-[72%]" />
          </div>

          {/* Industry nodes */}
          {nodes.map((node, index) => {
            const Icon = industryIcons[index];
            const isActive = index === active;
            return <button
              key={node.name}
              type="button"
              tabIndex={-1}
              onClick={() => select(index)}
              onPointerEnter={() => select(index)}
              onPointerLeave={release}
              style={{ left: node.left, top: node.top, transitionDelay: seen ? `${300 + index * 70}ms` : "0ms" }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 transition-[opacity,scale] duration-700 ease-[cubic-bezier(.34,1.56,.64,1)] motion-reduce:transition-none ${seen ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
            >
              <span className={`relative flex size-12 items-center justify-center rounded-full border transition-all duration-500 sm:size-16 lg:size-[4.5rem] ${isActive ? "scale-110 border-amitel-red bg-amitel-red text-white shadow-[0_0_40px_rgb(229_25_36/.6)]" : "border-white/15 bg-[#0f1828] text-white/70 hover:border-white/40 hover:text-white"}`}>
                {isActive && <span className="ind-hub-pulse absolute inset-0 rounded-full border-2 border-amitel-red" />}
                <Icon className="relative size-5 sm:size-6 lg:size-7" />
              </span>
              <span className={`pointer-events-none absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#0d1626]/95 px-3 py-1 text-xs font-medium text-white backdrop-blur transition-all duration-300 sm:block lg:mt-3 lg:px-3.5 lg:py-1.5 lg:text-sm ${isActive ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"}`}>{node.name}</span>
            </button>;
          })}
        </div>
      </div>
    </Container>
  </section>;
}
