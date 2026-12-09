"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { gsap } from "@/lib/gsap";
import { trustCopy } from "@/data/home";

gsap.registerPlugin(useGSAP);

export function TrustMarquee() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const counter = root.current?.querySelector<HTMLElement>("[data-counter]");
      if (counter) {
        const value = { current: 0 };
        const target = Number(counter.textContent?.replace("%", "") || 0);
        gsap.to(value, { current: target, duration: 1.4, ease: "power2.out", scrollTrigger: { trigger: counter, start: "top 90%", once: true }, onUpdate: () => { counter.textContent = `${value.current.toFixed(1)}%`; } });
      }
    });
    return () => media.revert();
  }, { scope: root });
  const repeated = [...trustCopy.logos, ...trustCopy.logos];
  return <section id="trust" ref={root} className="border-b border-slate-100 bg-amitel-bg py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader eyebrow={trustCopy.title} title={trustCopy.label} />
      <div className="mt-10 grid gap-8 sm:mt-12">
          <div className="grid grid-cols-2 items-start gap-6 sm:grid-cols-4">
            {trustCopy.stats.map((stat) => <Reveal key={stat.label} className="min-w-0">
              <p data-counter={stat.animate ? "true" : undefined} className="font-mono text-3xl text-amitel-ink sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
            </Reveal>)}
          </div>
        <div className="min-w-0">
          <div className="marquee relative overflow-hidden" aria-label={trustCopy.logoAriaLabel}>
            <div className="marquee-track flex w-max gap-3">
              {repeated.map((logo, index) => <div key={`${logo}-${index}`} className="group flex h-[4.25rem] w-36 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-[10px] font-bold uppercase tracking-[.14em] text-slate-400 grayscale transition hover:border-amitel-red/30 hover:text-amitel-red">{logo}</div>)}
            </div>
          </div>
        </div>
      </div>
    </Container>
  </section>;
}


