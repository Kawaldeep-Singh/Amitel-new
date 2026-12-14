"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { v2Process, v2Why } from "@/data/v2";
import { clientWhy } from "@/data/client";
import { gsap } from "@/lib/gsap";
import { SectionLabel, SplitReveal, motionOkQuery } from "@/components/v2/primitives";

/** Four-step timeline: a rail fills as you scroll and each step lights up in turn. */
export function V2Process({ index = "04" }: { index?: string }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      const q = gsap.utils.selector(root);
      const steps = q("[data-step]");
      const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-steps]")[0], start: "top 75%", end: "bottom 55%", scrub: 0.6 } });
      tl.fromTo(q("[data-rail-x]"), { scaleX: 0 }, { scaleX: 1, ease: "none", duration: steps.length }, 0)
        .fromTo(q("[data-rail-y]"), { scaleY: 0 }, { scaleY: 1, ease: "none", duration: steps.length }, 0);
      steps.forEach((step, index) => {
        tl.fromTo(step.querySelector("[data-node]"), { backgroundColor: "#f4f2ee", color: "#0b0f17" }, { backgroundColor: "#e51924", color: "#ffffff", borderColor: "#e51924", duration: 0.3 }, index + 0.1);
        tl.fromTo(step.querySelector("[data-step-body]"), { autoAlpha: 0.25, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5 }, index + 0.1);
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} className="bg-v2-paper py-24 text-v2-ink sm:py-32">
    <div className="container-x">
      <SectionLabel index={index}>{v2Process.label}</SectionLabel>
      <SplitReveal className="v2-display mt-6 max-w-4xl text-[clamp(2.2rem,5vw,4.6rem)] font-medium leading-[.98] tracking-[-.045em]">{v2Process.title}</SplitReveal>

      <ol data-steps className="relative mt-16 grid gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-8">
        <span aria-hidden="true" className="absolute bottom-0 left-[1.4rem] top-0 w-px bg-v2-ink/12 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[1.4rem] lg:h-px lg:w-auto" />
        <span aria-hidden="true" data-rail-y className="absolute bottom-0 left-[1.4rem] top-0 w-px origin-top bg-amitel-red lg:hidden" />
        <span aria-hidden="true" data-rail-x className="absolute left-0 right-0 top-[1.4rem] hidden h-px origin-left bg-amitel-red lg:block" />
        {v2Process.steps.map((step, index) => <li key={step.title} data-step className="relative grid grid-cols-[2.8rem_1fr] gap-5 lg:block">
          <span data-node className="relative z-10 flex size-11 items-center justify-center rounded-full border border-v2-ink/20 bg-v2-paper font-mono text-sm font-semibold">{String(index + 1).padStart(2, "0")}</span>
          <div data-step-body className="lg:mt-8">
            <p className="font-mono text-[11px] uppercase tracking-[.16em] text-amitel-red">{step.time}</p>
            <h3 className="v2-display mt-2 text-2xl font-medium tracking-tight sm:text-[1.75rem]">{step.title}</h3>
            <p className="mt-3 max-w-xs text-sm leading-6 text-v2-ink/65">{step.text}</p>
          </div>
        </li>)}
      </ol>
    </div>
  </section>;
}

/** Why Amitel: sticky parallax photo beside the client's numbered list of reasons. */
export function V2Why({ index = "05" }: { index?: string }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      const q = gsap.utils.selector(root);
      gsap.fromTo(q("[data-why-image] img"), { yPercent: -8, scale: 1.15 }, { yPercent: 8, scale: 1.15, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      q("[data-reason]").forEach((row) => {
        gsap.from(row, { autoAlpha: 0, y: 30, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: row, start: "top 88%", once: true } });
        gsap.from(row.querySelector("[data-reason-rule]"), { scaleX: 0, transformOrigin: "left center", duration: 1.1, ease: "expo.inOut", scrollTrigger: { trigger: row, start: "top 88%", once: true } });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} className="bg-white py-24 text-v2-ink sm:py-32">
    <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <SectionLabel index={index}>{clientWhy.title}</SectionLabel>
          <SplitReveal className="v2-display mt-6 text-[clamp(2.1rem,4vw,3.8rem)] font-medium leading-[1] tracking-[-.045em]">{clientWhy.text}</SplitReveal>
          <div data-why-image className="relative mt-10 aspect-[16/11] overflow-hidden rounded-md lg:aspect-auto lg:h-[min(46vh,30rem)]">
            <Image src={v2Why.image} alt={v2Why.imageAlt} fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover" />
          </div>
        </div>
      </div>
      <ol className="lg:col-span-7 lg:pt-4">
        {clientWhy.points.map((point, pointIndex) => <li key={point} data-reason className="group relative grid grid-cols-[3.5rem_1fr] items-baseline gap-4 py-7 sm:grid-cols-[5rem_1fr] sm:py-9">
          <span aria-hidden="true" data-reason-rule className="absolute inset-x-0 top-0 h-px bg-v2-ink/15" />
          <span className="font-mono text-sm text-v2-ink/40 transition-colors group-hover:text-amitel-red">{String(pointIndex + 1).padStart(2, "0")}</span>
          <h3 className="v2-display text-2xl font-medium tracking-tight transition-[transform,color] duration-500 group-hover:translate-x-2 group-hover:text-amitel-red sm:text-[2.1rem]">{point}</h3>
        </li>)}
      </ol>
    </div>
  </section>;
}
