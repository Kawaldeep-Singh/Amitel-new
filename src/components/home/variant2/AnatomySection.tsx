"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageOrPlaceholder } from "@/components/ui/ImageOrPlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { anatomyCopy, DELIVERY, RESPONSE_TIME } from "@/data/home";
import { gsap, ScrollTrigger } from "@/lib/gsap";

gsap.registerPlugin(useGSAP);

export function AnatomySection() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const steps = root.current?.querySelectorAll<HTMLElement>("[data-anatomy-step]");
      if (!steps) return;
      const triggers = Array.from(steps, (step, index) => ScrollTrigger.create({
        trigger: step,
        start: "top 48%",
        end: "bottom 48%",
        onEnter: () => setActive(index),
        onEnterBack: () => setActive(index),
      }));
      void document.fonts.ready.then(() => ScrollTrigger.refresh());
      return () => triggers.forEach((trigger) => trigger.kill());
    });
    return () => media.revert();
  }, { scope: root });

  return <section id="anatomy" ref={root} className="bg-white py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader eyebrow={anatomyCopy.eyebrow} title={anatomyCopy.title} />
      <div className="mt-10 hidden grid-cols-12 gap-8 lg:motion-safe:grid">
        <div className="col-span-5">
          {anatomyCopy.steps.map((step, index) => <div key={step.title} data-anatomy-step className="flex min-h-[68vh] items-center">
            <div className={`w-full rounded-2xl border p-8 transition-colors duration-300 ${active === index ? "border-amitel-red/35 bg-amitel-bg" : "border-slate-200 bg-white"}`}>
              <span className="font-mono text-xs font-bold text-amitel-red">0{index + 1} / 04</span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-amitel-navy">{step.title}</h3>
              <p className="mt-3 max-w-sm text-base leading-7 text-slate-600">{step.description}</p>
              <div aria-hidden="true" className="mt-7 h-1 rounded-full bg-slate-200"><div className="h-full rounded-full bg-amitel-red transition-[width] duration-500" style={{ width: `${((index + 1) / 4) * 100}%` }} /></div>
            </div>
          </div>)}
        </div>
        <div className="col-span-7">
          <div className="sticky top-24 flex h-[calc(100vh-7rem)] min-h-[560px] items-center justify-center overflow-hidden rounded-2xl bg-blueprint [perspective:1400px]">
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent" />
            <div className="relative h-[320px] w-[320px] [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-38deg)]">
              {anatomyCopy.steps.map((step, index) => <div key={step.title} className={`absolute inset-0 overflow-hidden rounded-2xl border-4 bg-white shadow-[0_30px_50px_rgba(13,31,61,.22)] transition-[transform,opacity,border-color] duration-700 [backface-visibility:hidden] ${active === index ? "border-amitel-red opacity-100" : "border-white/80 opacity-70"}`} style={{ transform: `translateZ(${index * 82 + (active === index ? 30 : 0)}px)` }}>
                <ImageOrPlaceholder src={step.image} alt="" className="absolute inset-0" sizes="320px" />
                <div className="absolute inset-0 bg-amitel-navy/20" />
                <span className="absolute bottom-4 left-4 rounded-lg bg-white/90 px-3 py-2 text-sm font-semibold text-amitel-navy">{step.title}</span>
              </div>)}
            </div>
            <div className="absolute bottom-6 left-6 rounded-full bg-white px-4 py-2 font-mono text-xs font-semibold text-amitel-red shadow-sm">LAYER 0{active + 1} / 04</div>
          </div>
        </div>
      </div>
      <div className="relative mt-10 space-y-5 before:absolute before:bottom-8 before:left-3 before:top-8 before:w-px before:bg-amitel-red/35 lg:motion-safe:hidden">
        {anatomyCopy.steps.map((step, index) => <article key={step.title} className="relative ml-8 grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-[180px_1fr] sm:items-center">
          <span aria-hidden="true" className="absolute -left-[26px] top-8 size-3 rounded-full border-[3px] border-amitel-red bg-white" />
          <ImageOrPlaceholder src={step.image} alt="" className="h-40 rounded-xl sm:h-32" sizes="(max-width:640px) 80vw, 180px" />
          <div><span className="font-mono text-xs font-bold text-amitel-red">0{index + 1} / 04</span><h3 className="mt-2 font-display text-xl font-semibold text-amitel-navy">{step.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p></div>
        </article>)}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4"><Button href="#feasibility">Start Your Enquiry<ArrowRight size={16} /></Button><span className="text-xs text-slate-500">Feasibility check in {RESPONSE_TIME} · Installation in {DELIVERY}</span></div>
    </Container>
  </section>;
}
