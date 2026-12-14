"use client";

import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { getRecommendedPlanForEmployees, plansCopy } from "@/data/home";
import { v2Plans } from "@/data/v2";
import { gsap } from "@/lib/gsap";
import { scrollWithLenis } from "@/lib/smoothScroll";
import { SectionLabel, SplitReveal, motionOkQuery } from "@/components/v2/primitives";

/* ---------------- Plans: team size → bandwidth ---------------- */

const tierHeights = [22, 40, 58, 76, 100];

export function V2Plans({ index = "07" }: { index?: string }) {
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
          <SectionLabel index={index}>{v2Plans.label}</SectionLabel>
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
