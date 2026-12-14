"use client";

import { useId, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PlaceholderLogo } from "@/components/ui/PlaceholderLogo";
import { industryIcons } from "@/components/ui/industryIcons";
import { clientClients, clientCommitment, clientFaq, clientIndustries } from "@/data/client";
import { gsap } from "@/lib/gsap";
import { countAttr, countUp } from "@/lib/countUp";

gsap.registerPlugin(useGSAP);

/* V1 sections built from the client brief. */

/* ---------------- Your Business. Our Commitment. ---------------- */

export function Commitment() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      return countUp(root.current);
    });
    return () => media.revert();
  }, { scope: root });

  return <section id="commitment" ref={root} className="border-b border-slate-100 bg-amitel-bg py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader title={clientCommitment.title} description={clientCommitment.text} centered />
      <dl className="mt-10 grid grid-cols-2 gap-4 sm:mt-12 sm:grid-cols-3 lg:grid-cols-5">
        {clientCommitment.stats.map((stat, index) => <Reveal key={stat.label} delay={index * 0.05} className={index === clientCommitment.stats.length - 1 ? "max-sm:col-span-2" : ""}>
          <div className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-amitel-red/30 hover:shadow-lg sm:p-6">
            <dt className="mt-2 text-sm font-medium text-slate-500">{stat.label}</dt>
            <dd className="order-first font-mono text-3xl font-semibold tracking-[-.04em] text-amitel-ink transition-colors group-hover:text-amitel-red sm:text-4xl">
              <span data-count={countAttr(stat.value)}>{stat.value}</span>
            </dd>
            <span aria-hidden="true" className="mt-5 h-1 w-8 rounded-full bg-amitel-red transition-all duration-500 group-hover:w-14" />
          </div>
        </Reveal>)}
      </dl>
    </Container>
  </section>;
}

/* ---------------- Industries We Serve ---------------- */

export function Industries() {
  return <section id="industries" className="bg-white py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader title={clientIndustries.title} description={clientIndustries.text} />
      <ul className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
        {clientIndustries.items.map((name, index) => {
          const Icon = industryIcons[index];
          return <li key={name}>
            <Reveal delay={(index % 4) * 0.05} className="h-full">
              <div className="group relative flex h-full min-h-40 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-amitel-red/30 hover:shadow-xl hover:shadow-slate-900/10">
                <span aria-hidden="true" className="absolute -right-10 -top-10 size-32 rounded-full bg-amitel-red/5 transition-transform duration-500 group-hover:scale-150" />
                <span className="relative flex size-12 items-center justify-center rounded-xl bg-amitel-red/10 text-amitel-red transition-colors group-hover:bg-amitel-red group-hover:text-white"><Icon size={22} aria-hidden="true" /></span>
                <h3 className="relative mt-8 font-display text-lg font-semibold leading-snug text-amitel-ink">{name}</h3>
              </div>
            </Reveal>
          </li>;
        })}
      </ul>
    </Container>
  </section>;
}

/* ---------------- Our Clients — That Trust Us! ---------------- */

export function ClientLogos() {
  const logos = Array.from({ length: clientClients.logoCount }, (_, index) => index);
  return <section id="clients" className="overflow-hidden border-y border-slate-100 bg-amitel-bg py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader title={clientClients.title} description={clientClients.text} centered />
    </Container>
    <div className="marquee relative mt-10 overflow-hidden [--logo-bg:#fff] sm:mt-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-amitel-bg to-transparent sm:w-32" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-amitel-bg to-transparent sm:w-32" />
      <div className="marquee-track flex w-max">
        {[false, true].map((copy) => <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0 gap-4 pr-4">
          {logos.map((index) => <li key={index} className="flex h-20 w-52 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400 grayscale transition hover:border-amitel-red/30 hover:text-amitel-red">
            <PlaceholderLogo index={index} />
          </li>)}
        </ul>)}
      </div>
    </div>
  </section>;
}

/* ---------------- FAQ ---------------- */

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  return <section id="faq" className="border-y border-slate-100 bg-amitel-bg py-16 sm:py-20 lg:py-24">
    <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <SectionHeader eyebrow={clientFaq.label} title={clientFaq.title} className="lg:sticky lg:top-32" />
      </div>
      <ul className="grid gap-3 lg:col-span-8">
        {clientFaq.items.map((item, index) => {
          const isOpen = open === index;
          const buttonId = `${baseId}-q-${index}`;
          const panelId = `${baseId}-a-${index}`;
          return <li key={item.q} className={`rounded-2xl border transition-colors ${isOpen ? "border-amitel-red/40 bg-white shadow-lg shadow-slate-900/5" : "border-slate-200 bg-white hover:border-slate-300"}`}>
            <h3>
              <button id={buttonId} type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : index)} className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6">
                <span className="font-display text-base font-semibold text-amitel-ink sm:text-lg">{item.q}</span>
                <span className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-amitel-red text-white" : "bg-slate-100 text-amitel-ink"}`}><Plus size={16} aria-hidden="true" /></span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} className={`v2-accordion ${isOpen ? "is-open" : ""}`}>
              <div className="overflow-hidden"><p className="px-5 pb-6 text-base leading-relaxed text-slate-600 sm:px-6 sm:pr-16">{item.a}</p></div>
            </div>
          </li>;
        })}
      </ul>
    </Container>
  </section>;
}
