"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { clientClients, clientCommitment, clientIndustries } from "@/data/client";
import { gsap } from "@/lib/gsap";
import { countAttr, countUp } from "@/lib/countUp";
import { industryIcons } from "@/components/ui/industryIcons";
import { PlaceholderLogo } from "@/components/ui/PlaceholderLogo";
import { SectionLabel, SplitReveal, motionOkQuery } from "@/components/v2/primitives";

/* Sections built from the client brief, in the V2 visual language. Shared by /v2 and /v3. */

function splitTitle(title: string) {
  /* "Your Business. Our Commitment." → accent the second sentence. */
  const cut = title.indexOf(". ");
  return cut < 0 ? { head: title, tail: "" } : { head: title.slice(0, cut + 1), tail: title.slice(cut + 2) };
}

/* ---------------- Your Business. Our Commitment. ---------------- */

export function V2Commitment({ index = "01", light = false }: { index?: string; light?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const { head, tail } = splitTitle(clientCommitment.title);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-stat]"), { autoAlpha: 0, y: 40, duration: 1.1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: q("[data-stats]")[0], start: "top 82%", once: true } });
      gsap.from(q("[data-stat-rule]"), { scaleX: 0, transformOrigin: "left center", duration: 1.2, stagger: 0.08, ease: "expo.inOut", scrollTrigger: { trigger: q("[data-stats]")[0], start: "top 82%", once: true } });
      return countUp(root.current);
    });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} id="commitment" className={`v2-section ${light ? "bg-v2-paper text-v2-ink" : "bg-v2-ink text-white"}`}>
    <div className="container-x">
      <div className="grid gap-6 max-lg:text-center lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <SectionLabel index={index} light={!light} className="max-lg:justify-center" />
          <SplitReveal className="v2-display mt-6 v2-t-h2">
            {head}{tail && <> <em className="v2-serif font-normal italic tracking-[-.02em] text-amitel-red">{tail}</em></>}
          </SplitReveal>
        </div>
        <p className={`max-w-sm v2-t-lead max-lg:mx-auto lg:col-span-4 ${light ? "text-v2-ink/65" : "text-white/60"}`}>{clientCommitment.text}</p>
      </div>

      <dl data-stats className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:mt-16 lg:grid-cols-5 lg:gap-x-8">
        {clientCommitment.stats.map((stat, statIndex) => <div key={stat.label} data-stat className={`relative flex flex-col pt-6 ${statIndex === clientCommitment.stats.length - 1 ? "max-sm:col-span-2" : ""}`}>
          <span aria-hidden="true" data-stat-rule className={`absolute inset-x-0 top-0 h-px ${light ? "bg-v2-ink/15" : "bg-white/20"}`} />
          <span aria-hidden="true" className="absolute left-0 top-0 h-px w-8 bg-amitel-red" />
          <dt className={`v2-t-label ${light ? "text-v2-ink/65" : "text-white/55"}`}>{stat.label}</dt>
          <dd className="v2-display order-first mt-3 v2-t-stat">
            <span data-count={countAttr(stat.value)}>{stat.value}</span>
          </dd>
        </div>)}
      </dl>
    </div>
  </section>;
}

/* ---------------- Industries We Serve ---------------- */

export function V2IndustryGrid({ index = "06" }: { index?: string }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-industry]"), { autoAlpha: 0, y: 32, duration: 0.9, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: q("[data-industries]")[0], start: "top 82%", once: true } });
    });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} id="industries" className="bg-v2-paper v2-section text-v2-ink">
    <div className="container-x">
      <div className="grid gap-6 border-b border-v2-line pb-10 max-lg:text-center lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <SectionLabel index={index} className="max-lg:justify-center" />
          <SplitReveal className="v2-display mt-6 v2-t-h2">{clientIndustries.title}</SplitReveal>
        </div>
        <p className="max-w-md v2-t-lead text-v2-ink/60 max-lg:mx-auto lg:col-span-4 lg:col-start-9">{clientIndustries.text}</p>
      </div>

      <ul data-industries className="grid grid-cols-1 gap-px border-b border-v2-line bg-v2-line sm:grid-cols-2 lg:grid-cols-4">
        {clientIndustries.items.map((name, itemIndex) => {
          const Icon = industryIcons[itemIndex];
          return <li key={name} data-industry className="group relative flex min-h-[11rem] flex-col justify-between overflow-hidden bg-v2-paper p-6 sm:min-h-[12.5rem] lg:p-7">
            <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-v2-ink transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-y-100" />
            <div className="relative flex items-start justify-between">
              <span className="flex size-12 items-center justify-center rounded-full border border-v2-ink/15 text-amitel-red transition-colors duration-500 group-hover:border-white/20"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
              <span className="font-mono text-xs text-v2-ink/40 transition-colors duration-500 group-hover:text-white/50">{String(itemIndex + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="v2-display relative mt-8 v2-t-h4 transition-colors duration-500 group-hover:text-white">{name}</h3>
          </li>;
        })}
      </ul>
    </div>
  </section>;
}

/* ---------------- Our Clients — That Trust Us! ---------------- */

export function V2Clients({ index = "07" }: { index?: string }) {
  const logos = Array.from({ length: clientClients.logoCount }, (_, logoIndex) => logoIndex);
  const rows = [logos, [...logos].reverse()];
  const [paused, setPaused] = useState(false);
  return <section id="clients" aria-labelledby="v2-clients-title" className="overflow-hidden bg-v2-ink v2-section text-white">
    {/* Left-aligned like every other section; the right side holds the logo badges and the marquee's pause control. */}
    <div className="container-x grid gap-8 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <SectionLabel index={index} light />
        <SplitReveal className="v2-display mt-6 v2-t-h2">
          <span id="v2-clients-title">{clientClients.title} <em className="v2-serif font-normal italic tracking-[-.02em] text-amitel-red">{clientClients.text}</em></span>
        </SplitReveal>
      </div>
      <div className="flex items-center gap-5 lg:col-span-4 lg:justify-end">
        <ul aria-hidden="true" className="flex -space-x-3">
          {logos.slice(0, 5).map((logoIndex) => <li key={logoIndex} className="flex size-12 items-center justify-center rounded-full border-2 border-v2-ink bg-[#1a1f2b] text-white/70 [--logo-bg:#1a1f2b] transition-transform duration-300 hover:z-10 hover:-translate-y-1 hover:text-white sm:size-14">
            <PlaceholderLogo index={logoIndex} markOnly className="size-5 sm:size-6" />
          </li>)}
          <li className="flex size-12 items-center justify-center rounded-full border-2 border-v2-ink bg-amitel-red text-sm font-semibold sm:size-14">+{logos.length - 5}</li>
        </ul>
        <span aria-hidden="true" className="h-10 w-px bg-white/15" />
        <button type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused} aria-label={paused ? "Play client logos" : "Pause client logos"} className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-amitel-red hover:bg-amitel-red hover:text-white sm:size-14">
          {paused ? <Play size={18} aria-hidden="true" className="translate-x-px" /> : <Pause size={18} aria-hidden="true" />}
        </button>
      </div>
    </div>
    <div className={`v2-logos mt-12 grid gap-4 [--logo-bg:#0b0f17] lg:mt-14 ${paused ? "is-paused" : ""}`}>
      {rows.map((row, rowIndex) => <div key={rowIndex} className={`v2-ticker-track flex w-max ${rowIndex === 1 ? "v2-logos-reverse" : ""}`}>
        {[false, true].map((copy) => <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0 items-center gap-4 pr-4">
          {row.map((logoIndex) => <li key={logoIndex} className="flex h-24 w-56 items-center justify-center rounded-md border border-white/10 bg-white/[.03] text-white/45 transition-colors hover:border-white/25 hover:text-white">
            <PlaceholderLogo index={logoIndex} />
          </li>)}
        </ul>)}
      </div>)}
    </div>
  </section>;
}
