"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { getRecommendedPlanForEmployees, plansCopy } from "@/data/home";
import { v2Industries, v2Plans } from "@/data/v2";
import { gsap } from "@/lib/gsap";
import { scrollWithLenis } from "@/lib/smoothScroll";
import { SectionLabel, SplitReveal, motionOkQuery } from "@/components/v2/primitives";

/* ---------------- Industries: tabs ---------------- */

export function V2Industries() {
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const item = v2Industries.items[active];

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      const q = gsap.utils.selector(panel);
      gsap.timeline()
        .fromTo(q("[data-ind-image]"), { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" })
        .fromTo(q("[data-ind-image] img"), { scale: 1.15 }, { scale: 1, duration: 1.2, ease: "expo.out" }, 0.1)
        .fromTo(q("[data-ind-text]"), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "expo.out" }, 0.15);
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [active], revertOnUpdate: true });

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const count = v2Industries.items.length;
    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (active + 1) % count;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (active - 1 + count) % count;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = count - 1;
    if (next < 0) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return <section ref={root} className="bg-v2-paper py-24 text-v2-ink sm:py-32">
    <div className="container-x">
      <SectionLabel index="06">{v2Industries.label}</SectionLabel>
      <SplitReveal className="v2-display mt-6 max-w-3xl text-[clamp(2.2rem,5vw,4.6rem)] font-medium leading-[.98] tracking-[-.045em]">{v2Industries.title}</SplitReveal>

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <div role="tablist" aria-label="Industries" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
          {v2Industries.items.map((industry, index) => <button
            key={industry.key}
            ref={(node) => { tabs.current[index] = node; }}
            role="tab"
            type="button"
            id={`ind-tab-${industry.key}`}
            aria-selected={active === index}
            aria-controls="ind-panel"
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={onKeyDown}
            className={`group flex shrink-0 items-center justify-between gap-4 rounded-full border px-5 py-3 text-left text-sm font-medium transition-colors lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-5 lg:text-xl ${active === index ? "border-v2-ink bg-v2-ink text-white lg:border-v2-ink lg:bg-transparent lg:text-v2-ink" : "border-v2-ink/15 text-v2-ink/55 hover:text-v2-ink lg:border-v2-line"}`}
          >
            <span className="flex items-center gap-4"><span className="hidden font-mono text-xs text-v2-ink/40 lg:inline">{String(index + 1).padStart(2, "0")}</span><span className="v2-display whitespace-nowrap tracking-tight">{industry.name}</span></span>
            <ArrowRight size={18} aria-hidden="true" className={`hidden transition-all duration-300 lg:block ${active === index ? "translate-x-0 text-amitel-red opacity-100" : "-translate-x-2 opacity-0"}`} />
          </button>)}
        </div>

        <div ref={panel} id="ind-panel" role="tabpanel" aria-labelledby={`ind-tab-${item.key}`} className="grid gap-8 lg:col-span-8 lg:grid-cols-2">
          <div data-ind-image className="relative aspect-[4/3] overflow-hidden rounded-md lg:aspect-auto lg:min-h-[26rem]">
            <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 32vw, 90vw" className="object-cover" />
          </div>
          <div className="flex flex-col">
            <p data-ind-text className="font-mono text-[11px] uppercase tracking-[.16em] text-v2-ink/50">What matters</p>
            <p data-ind-text className="v2-display mt-3 text-[1.75rem] font-medium leading-tight tracking-tight sm:text-3xl">{item.need}</p>
            <p data-ind-text className="mt-8 font-mono text-[11px] uppercase tracking-[.16em] text-v2-ink/50">Typical setup</p>
            <ul data-ind-text className="mt-3 flex flex-wrap gap-2">{item.setup.map((part) => <li key={part} className="rounded-full border border-v2-ink/15 bg-white px-4 py-2 text-sm font-medium">{part}</li>)}</ul>
            <div data-ind-text className="mt-auto flex items-end justify-between gap-4 border-t border-v2-line pt-6 max-lg:mt-10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[.16em] text-v2-ink/50">Usual bandwidth</p>
                <p className="v2-display mt-1 text-2xl font-medium tracking-tight">{item.bandwidth}</p>
              </div>
              <button type="button" onClick={() => scrollWithLenis("#v2-contact", { offset: -80 })} className="group inline-flex items-center gap-2 text-sm font-semibold text-amitel-red">Plan my setup<ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>;
}

/* ---------------- Plans: team size → bandwidth ---------------- */

const tierHeights = [22, 40, 58, 76, 100];

export function V2Plans() {
  const root = useRef<HTMLElement>(null);
  const [employees, setEmployees] = useState(50);
  const recommended = getRecommendedPlanForEmployees(employees);
  const activeIndex = plansCopy.tiers.findIndex((tier) => tier.bandwidth === recommended.bandwidth);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      gsap.from(gsap.utils.toArray("[data-bar]", root.current), { scaleY: 0, transformOrigin: "bottom center", duration: 1.2, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current?.querySelector("[data-bars]"), start: "top 80%", once: true } });
    });
    return () => mm.revert();
  }, { scope: root });

  const choose = (bandwidth: string, people: number) => {
    window.dispatchEvent(new CustomEvent("amitel:prefill", { detail: { product: "Internet Leased Line" } }));
    window.dispatchEvent(new CustomEvent("amitel:plan", { detail: { bandwidth, employees: people } }));
    scrollWithLenis("#v2-contact", { offset: -80 });
  };

  const progress = ((employees - plansCopy.rangeMin) / (plansCopy.rangeMax - plansCopy.rangeMin)) * 100;

  return <section ref={root} id="plans" className="bg-white py-24 text-v2-ink sm:py-32">
    <div className="container-x">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <SectionLabel index="07">{v2Plans.label}</SectionLabel>
          <SplitReveal className="v2-display mt-6 text-[clamp(2.2rem,5vw,4.6rem)] font-medium leading-[.98] tracking-[-.045em]">{v2Plans.title}</SplitReveal>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <label htmlFor="v2-team" className="flex items-baseline justify-between gap-4 text-sm font-medium text-v2-ink/70">{v2Plans.slider}<output htmlFor="v2-team" className="v2-display text-4xl font-medium tracking-tight text-v2-ink">{employees}{employees >= plansCopy.rangeMax ? "+" : ""}</output></label>
          <input id="v2-team" type="range" min={plansCopy.rangeMin} max={plansCopy.rangeMax} step={5} value={employees} onChange={(event) => setEmployees(Number(event.target.value))} aria-valuetext={`${employees} people`} style={{ "--range-progress": `${progress}%` } as React.CSSProperties} className="v2-range mt-5 w-full cursor-pointer" />
          <div className="mt-2 flex justify-between font-mono text-[10px] text-v2-ink/40"><span>{plansCopy.rangeMin}</span><span>{plansCopy.rangeMax}+</span></div>
        </div>
      </div>

      <ul data-bars className="mt-16 grid grid-cols-5 items-end gap-2 sm:gap-4">
        {plansCopy.tiers.map((tier, index) => {
          const isActive = index === activeIndex;
          return <li key={tier.bandwidth} className="flex h-full flex-col justify-end">
            <button type="button" onClick={() => setEmployees(Math.min(plansCopy.rangeMax, tier.max))} aria-pressed={isActive} aria-label={`${tier.bandwidth}, ${tier.employees}`} className="group flex h-[15rem] w-full flex-col sm:h-[22rem]">
              <span className="relative block w-full flex-1">
                <span style={{ bottom: `calc(${tierHeights[index]}% + .6rem)` }} className={`v2-display absolute left-0 whitespace-nowrap text-left text-sm font-medium tracking-tight transition-colors sm:text-3xl ${isActive ? "text-amitel-red" : "text-v2-ink/70 group-hover:text-v2-ink"}`}>{tier.bandwidth}</span><span data-bar style={{ height: `${tierHeights[index]}%` }} className={`absolute inset-x-0 bottom-0 block rounded-t-md transition-colors duration-500 ${isActive ? "bg-amitel-red" : "bg-v2-ink/[.07] group-hover:bg-v2-ink/15"}`} /></span>
            </button>
            <p className={`mt-3 border-t pt-3 text-[11px] leading-snug sm:text-sm ${isActive ? "border-amitel-red text-v2-ink" : "border-v2-line text-v2-ink/50"}`}>{tier.employees}</p>
          </li>;
        })}
      </ul>

      <div className="mt-12 flex flex-col gap-6 border-t border-v2-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="v2-display text-2xl font-medium tracking-tight sm:text-3xl">Recommended: <span className="text-amitel-red">{recommended.bandwidth}</span></p>
        <div className="flex flex-col items-start gap-3 sm:items-end">
          <button type="button" onClick={() => choose(recommended.bandwidth, employees)} className="group inline-flex h-14 items-center gap-3 rounded-full bg-v2-ink pl-6 pr-2 text-sm font-semibold text-white transition-colors hover:bg-amitel-red">{v2Plans.cta}<span className="flex size-10 items-center justify-center rounded-full bg-white text-v2-ink transition-transform duration-300 group-hover:rotate-[-45deg]"><ArrowRight size={16} aria-hidden="true" /></span></button>
          <p className="text-xs text-v2-ink/50">{v2Plans.note}</p>
        </div>
      </div>
    </div>
  </section>;
}
