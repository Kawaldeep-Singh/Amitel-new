"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getRecommendedPlanForEmployees, plansCopy } from "@/data/home";

export function PlanFinder() {
  const [employees, setEmployees] = useState(50);
  const selected = getRecommendedPlanForEmployees(employees);
  const selectedIndex = plansCopy.tiers.indexOf(selected);
  useEffect(() => {
    const syncEmployees = (event: Event) => {
      const detail = (event as CustomEvent<{ employees?: number }>).detail;
      if (typeof detail?.employees === "number") setEmployees(detail.employees);
    };
    window.addEventListener("amitel:plan", syncEmployees);
    return () => window.removeEventListener("amitel:plan", syncEmployees);
  }, []);
  const selectPlan = (bandwidth: string) => {
    window.dispatchEvent(new CustomEvent("amitel:product", { detail: "Internet Leased Line" }));
    window.dispatchEvent(new CustomEvent("amitel:plan", { detail: { employees, bandwidth } }));
  };
  return <section id="plans" className="bg-amitel-bg py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader eyebrow={plansCopy.eyebrow} title={plansCopy.title} />
      <div className="mt-10 sm:mt-12 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <label htmlFor="employee-range" className="text-sm font-semibold text-amitel-ink">{plansCopy.sliderLabel}</label>
          <p className="font-mono text-2xl font-semibold text-amitel-red">{employees === 250 ? "250+" : employees}</p>
        </div>
        <input id="employee-range" type="range" min={plansCopy.rangeMin} max={plansCopy.rangeMax} step={1} value={employees} onChange={(event) => setEmployees(Number(event.target.value))} aria-valuetext={`${employees === plansCopy.rangeMax ? plansCopy.ticks.at(-1) : employees} employees; ${selected.bandwidth} recommended`} className="mt-5 h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-amitel-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amitel-red" />
        <div className="mt-3 flex justify-between font-mono text-[10px] font-semibold text-slate-500 sm:text-xs">{plansCopy.ticks.map((tick) => <button type="button" key={tick} onClick={() => setEmployees(tick === plansCopy.ticks.at(-1) ? plansCopy.rangeMax : Number(tick))} className="rounded px-1 py-1 hover:text-amitel-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-amitel-red">{tick}</button>)}</div>
        <p className="mt-5 text-sm text-slate-600" aria-live="polite">{plansCopy.recommendation} <strong className="text-amitel-ink">{selected.bandwidth}</strong></p>
      </div>
      <div className="mt-6 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {plansCopy.tiers.map((tier, index) => <article key={tier.bandwidth} aria-current={index === selectedIndex ? "true" : undefined} className={`relative flex flex-col rounded-2xl border p-5 transition duration-300 ${index === selectedIndex ? "-translate-y-1 border-amitel-red bg-white shadow-[0_18px_45px_rgba(229,25,36,.12)]" : "border-slate-200 bg-white"}`}>
          {index === selectedIndex && <span className="absolute -top-3 left-4 rounded-full bg-amitel-red px-3 py-1 text-[9px] font-bold uppercase tracking-[.15em] text-white">Recommended</span>}
          <p className="mt-1 font-mono text-2xl font-semibold tracking-[-.05em] text-amitel-ink">{tier.bandwidth}</p>
          <p className="mt-2 min-h-10 text-xs leading-5 text-slate-500">{tier.employees}</p>
          <p className="mt-4 text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">{plansCopy.featureLabel}</p>
          <ul className="mt-3 grid flex-1 gap-2 text-xs text-slate-600">{plansCopy.features.map((feature) => <li key={feature} className="flex items-start gap-2"><Check className="mt-0.5 size-3 shrink-0 text-amitel-red" aria-hidden="true"/>{feature}</li>)}</ul>
          <Button href="#feasibility" variant={index === selectedIndex ? "primary" : "secondary"} onClick={() => selectPlan(tier.bandwidth)} className="mt-5 w-full px-3 py-2 text-[11px]">{plansCopy.cta}<ArrowRight size={13} aria-hidden="true"/></Button>
        </article>)}
      </div>
      <p className="mt-4 text-xs text-slate-500">{plansCopy.noPricing}</p>
    </Container>
  </section>;
}


