"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { v2Manifesto, v2Ticker } from "@/data/v2";
import { gsap } from "@/lib/gsap";
import { SectionLabel, motionOkQuery } from "@/components/v2/primitives";

/** Fact ticker: pure CSS marquee, pauses on hover. */
export function V2Ticker() {
  return <section aria-label="Service highlights" className="v2-ticker overflow-hidden border-y border-white/10 bg-v2-ink py-5 text-white">
    <div className="v2-ticker-track flex w-max">
      {[false, true].map((copy) => <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0 items-center">
        {v2Ticker.map((item) => <li key={item} className="flex items-center gap-8 pr-8 text-lg font-medium tracking-tight sm:text-xl">
          <span className="v2-display whitespace-nowrap">{item}</span>
          <span aria-hidden="true" className="text-amitel-red">✳</span>
        </li>)}
      </ul>)}
    </div>
  </section>;
}

/** Manifesto paragraph that inks in word by word as it scrolls past. */
export function V2Manifesto({ index = "01" }: { index?: string }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      const words = gsap.utils.toArray<HTMLElement>("[data-word]", root.current);
      gsap.fromTo(words, { opacity: 0.14 }, {
        opacity: 1,
        ease: "none",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current?.querySelector("[data-manifesto]"), start: "top 78%", end: "bottom 45%", scrub: 0.4 },
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} id="v2-manifesto" className="bg-v2-paper py-24 text-v2-ink sm:py-32 lg:py-40">
    <div className="container-x grid gap-8 lg:grid-cols-12">
      <SectionLabel index={index} className="lg:col-span-3 lg:pt-3">{v2Manifesto.label}</SectionLabel>
      <p data-manifesto className="v2-display text-[clamp(1.75rem,3.6vw,3.4rem)] font-medium leading-[1.12] tracking-[-.03em] lg:col-span-9">
        {v2Manifesto.text.split(" ").map((word, index) => <span key={`${word}-${index}`} data-word className="inline">{word} </span>)}
      </p>
    </div>
  </section>;
}
