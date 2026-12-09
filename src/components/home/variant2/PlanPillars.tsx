"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TiltCard } from "@/components/ui/TiltCard";
import { getRecommendedPlanForEmployees, plansCopy } from "@/data/home";
import { isoBox, isoColors } from "@/lib/iso";

export function PlanPillars() {
  const [employees, setEmployees] = useState(50);
  const selected = getRecommendedPlanForEmployees(employees);
  const selectedIndex = plansCopy.tiers.indexOf(selected);
  useEffect(() => {
    const sync = (event: Event) => {
      const value = (event as CustomEvent<{ employees?: number }>).detail?.employees;
      if (typeof value === "number") setEmployees(value);
    };
    window.addEventListener("amitel:plan", sync);
    return () => window.removeEventListener("amitel:plan", sync);
  }, []);
  const choose = (bandwidth: string) => {
    window.dispatchEvent(new CustomEvent("amitel:prefill", { detail: { product: "Internet Leased Line" } }));
    window.dispatchEvent(new CustomEvent("amitel:plan", { detail: { bandwidth, employees } }));
  };
  return <section id="plans" className="bg-white py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader eyebrow="Plans" title={plansCopy.title} />
      <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-blueprint p-6 sm:mt-12 sm:p-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <label htmlFor="v2-employee-range" className="text-sm font-semibold text-amitel-navy">{plansCopy.sliderLabel}</label>
          <p className="mt-3 font-mono text-4xl font-bold text-amitel-red">{employees === 250 ? "250+" : employees}</p>
          <input id="v2-employee-range" type="range" min={plansCopy.rangeMin} max={plansCopy.rangeMax} value={employees} onChange={(event) => setEmployees(Number(event.target.value))} aria-valuetext={`${employees} employees; ${selected.bandwidth} recommended`} className="mt-6 w-full cursor-pointer accent-amitel-red" />
          <div className="mt-2 flex justify-between text-xs text-slate-500">{plansCopy.ticks.map((tick) => <button type="button" key={tick} onClick={() => setEmployees(tick === "250+" ? 250 : Number(tick))} className="rounded px-1 py-1 hover:text-amitel-red">{tick}</button>)}</div>
          <p className="mt-5 text-sm text-slate-600" aria-live="polite">{plansCopy.recommendation} <strong className="text-amitel-navy">{selected.bandwidth}</strong></p>
        </div>
        <div className="min-w-0 overflow-hidden lg:col-span-7">
          <svg viewBox="0 0 520 285" role="img" aria-label={`Five bandwidth pillars; ${selected.bandwidth} is recommended`} className="w-full">
            <path d="M28 240H492" stroke="#cbd5e1" strokeWidth="2" />
            {plansCopy.tiers.map((tier, index) => {
              const faces = isoBox({ x: 0, y: 0, w: 1.15, d: 1.15, h: 1.1 + index * .8, s: 29 });
              const colors = selectedIndex === index ? isoColors.red : isoColors.light;
              return <g key={tier.bandwidth} transform={`translate(${68 + index * 96} ${selectedIndex === index ? 226 : 240})`} className="transition-transform duration-500">
                <polygon points={faces.left} fill={colors.left} stroke="#cbd5e1" strokeWidth="1" />
                <polygon points={faces.right} fill={colors.right} stroke="#cbd5e1" strokeWidth="1" />
                <polygon points={faces.top} fill={colors.top} stroke="#cbd5e1" strokeWidth="1" />
                <text x="0" y="31" textAnchor="middle" fill="#0d1f3d" fontSize="12" fontWeight="700">{tier.bandwidth}</text>
              </g>;
            })}
          </svg>
          <p className="text-center text-xs text-slate-500">Plan tiers shown for comparison, not to scale.</p>
        </div>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {plansCopy.tiers.map((tier, index) => <TiltCard maxRotation={5} key={tier.bandwidth} className={`flex min-w-0 flex-col border bg-white p-5 ${index === selectedIndex ? "border-amitel-red shadow-[0_14px_35px_rgba(229,25,36,.1)]" : "border-slate-200"}`}>
          {index === selectedIndex && <span className="mb-2 self-start rounded-full bg-amitel-red px-2.5 py-1 text-[10px] font-bold text-white">Recommended</span>}
          <h3 className="font-mono text-2xl font-bold text-amitel-navy">{tier.bandwidth}</h3>
          <p className="mt-2 min-h-10 text-xs leading-5 text-slate-500">{tier.employees}</p>
          <ul className="mt-5 grid flex-1 gap-2 text-xs text-slate-600">{plansCopy.features.map((feature) => <li key={feature} className="flex gap-2"><Check className="size-4 shrink-0 text-amitel-red" aria-hidden="true" />{feature}</li>)}</ul>
          <Button href="#feasibility" onClick={() => choose(tier.bandwidth)} variant={index === selectedIndex ? "primary" : "secondary"} className="mt-6 w-full border border-slate-200 px-2 text-xs">Book Now<ArrowRight size={14} /></Button>
        </TiltCard>)}
      </div>
      <p className="mt-4 text-xs text-slate-500">{plansCopy.noPricing}</p>
    </Container>
  </section>;
}
