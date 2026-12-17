"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, Check, Gauge, Globe, Headset, MailX, Mic, Network, Rocket, ShieldCheck, Users } from "lucide-react";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceHero } from "@/components/services/ServiceHero";
import { plansCopy } from "@/data/home";
import { illAddOns, illAdvantages, illBenefits, illPage, illPlans } from "@/data/services";

/* Internet Leased Line page. Copy lives in src/data/services.ts. */

/** The customer's office on top, the key figures of its line along the fiber underneath. */
export function IllHero() {
  return <ServiceHero page={illPage} icons={[Gauge, ShieldCheck, Rocket, Headset]} photoClass="object-[30%_50%] lg:object-[50%_72%]" />;
}

const flow = (duration: string) => ({ "--flow": duration }) as CSSProperties;

/** The same office on a shared line and on its own line, drawn as moving traffic. */
export function IllAdvantages() {
  const { labels, shared, dedicated } = illAdvantages;
  const end = "flex size-11 shrink-0 items-center justify-center rounded-xl sm:size-12";
  const sharedPaths = [
    { d: "M0 24 C110 24 110 72 200 72 H400", color: "#94a3b8", speed: "2.6s" },
    { d: "M0 80 H400", color: "#e51924", speed: "3.4s" },
    { d: "M0 136 C110 136 110 88 200 88 H400", color: "#94a3b8", speed: "2.2s" },
  ];
  return <section aria-label={illAdvantages.title} className="section-gap bg-amitel-bg">
    <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
      <div className="lg:col-span-5">
        <SectionHeader title={illAdvantages.title} accent={illAdvantages.accent} description={illAdvantages.text} />
        <dl className="mt-8 border-t border-slate-300/70">
          {illAdvantages.items.map((item) => <div key={item.title} className="border-b border-slate-300/70 py-5">
            <dt className="t-h4 text-amitel-ink">{item.title}</dt>
            <dd className="t-body mt-1.5 text-slate-600">{item.text}</dd>
          </div>)}
        </dl>
      </div>

      <Reveal className="grid grid-cols-1 gap-4 lg:col-span-7">
        <figure className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <figcaption><span className="t-h4 block text-amitel-ink">{shared.title}</span><span className="t-small text-slate-600">{shared.text}</span></figcaption>
          <div aria-hidden="true" className="mt-5 flex items-center gap-3">
            <div className="flex h-40 shrink-0 flex-col justify-between">
              <span className={`${end} bg-slate-200 text-slate-500`}><Users size={20} /></span>
              <span className={`${end} bg-amitel-red text-white`}><Building2 size={20} /></span>
              <span className={`${end} bg-slate-200 text-slate-500`}><Users size={20} /></span>
            </div>
            <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="h-40 w-0 min-w-0 flex-1" fill="none">
              {/* Three sources squeeze into one line */}
              {sharedPaths.map(({ d }) => <path key={d} d={d} stroke="#e2e8f0" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />)}
              {sharedPaths.map(({ d, color, speed }) => <path key={d} d={d} stroke={color} strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="svc-flow" style={flow(speed)} />)}
            </svg>
            <span className={`${end} bg-amitel-ink text-white`}><Globe size={20} /></span>
          </div>
          <p aria-hidden="true" className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
            <span className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-amitel-red" />{labels.you}</span>
            <span className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-slate-400" />{labels.others}</span>
          </p>
        </figure>

        <figure className="rounded-2xl bg-amitel-ink p-5 text-white sm:p-7">
          <figcaption><span className="t-h4 block">{dedicated.title}</span><span className="t-small text-white/70">{dedicated.text}</span></figcaption>
          <div aria-hidden="true" className="mt-6 flex items-center gap-3">
            <span className={`${end} bg-amitel-red`}><Building2 size={20} /></span>
            <div className="min-w-0 flex-1">
              {[labels.upload, labels.download].map((label, index) => <div key={label} className={index ? "mt-4" : ""}>
                <p className="mb-1.5 text-center text-sm text-white/75">{label}</p>
                <svg viewBox="0 0 400 12" preserveAspectRatio="none" className="h-3 w-full" fill="none">
                  <path d="M0 6 H400" stroke="rgb(255 255 255 / .12)" strokeWidth="10" vectorEffect="non-scaling-stroke" />
                  <path d="M0 6 H400" stroke="#ff4a52" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" className={`svc-flow ${index ? "svc-flow-back" : ""}`} style={flow(".45s")} />
                </svg>
              </div>)}
            </div>
            <span className={`${end} bg-white text-amitel-ink`}><Globe size={20} /></span>
          </div>
        </figure>
      </Reveal>
    </Container>
  </section>;
}

/** Four benefits as photo cards; wide and narrow cards swap sides on the second row. */
export function IllBenefits() {
  return <section aria-label={illBenefits.title} className="section-gap bg-white">
    <Container>
      <SectionHeader title={illBenefits.title} accent={illBenefits.accent} />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {illBenefits.items.map((item, index) => <li key={item.title} className={index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5"}>
          <Reveal delay={(index % 2) * 0.08} className="h-full">
            <article className="group relative isolate flex h-full min-h-[22rem] items-end overflow-hidden rounded-2xl bg-amitel-ink text-white lg:min-h-[24rem]">
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 52vw" className="-z-20 object-cover transition-transform duration-1000 ease-out group-hover:scale-105" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-amitel-ink via-amitel-ink/65 to-amitel-ink/5" />
              <div className="p-6 sm:p-8"><h3 className="t-h3">{item.title}</h3><p className="t-body mt-2 max-w-md text-white/85">{item.text}</p></div>
            </article>
          </Reveal>
        </li>)}
      </ul>
    </Container>
  </section>;
}

const barHeights = [30, 46, 62, 79, 100];

/** Speed picker: taller bar, faster line. Book Now fills the choice into the form below. */
export function IllPlans() {
  const [active, setActive] = useState(2);
  const tier = plansCopy.tiers[active];
  const book = () => {
    window.dispatchEvent(new CustomEvent("amitel:product", { detail: illPage.title }));
    window.dispatchEvent(new CustomEvent("amitel:plan", { detail: { bandwidth: tier.bandwidth } }));
  };
  return <section id="plans" className="section-gap bg-amitel-ink text-white">
    <Container>
      <SectionHeader title={illPlans.title} accent={illPlans.accent} light />
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div role="group" aria-label={illPlans.prompt} className="flex h-64 items-end gap-2 sm:h-72 sm:gap-3">
            {plansCopy.tiers.map((option, index) => {
              const [speed, unit] = option.bandwidth.split(" ");
              return <button
                key={option.bandwidth}
                type="button"
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                style={{ height: `${barHeights[index]}%` }}
                className={`flex min-w-0 flex-1 flex-col justify-end rounded-xl px-1 pb-4 text-center transition-colors duration-300 focus-visible:outline-white sm:rounded-2xl ${index === active ? "bg-amitel-red" : "bg-white/10 text-white/80 hover:bg-white/20"}`}
              >
                <span className="block font-display text-lg font-semibold leading-tight sm:text-2xl">{speed}</span>{" "}
                <span className="block text-sm">{unit}</span>
              </button>;
            })}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-6">
            <div aria-live="polite"><p className="t-h2">{tier.bandwidth}</p><p className="t-body mt-1 text-white/75">{tier.employees}</p></div>
            <a href="#feasibility" onClick={book} className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-amitel-red px-7 text-base font-semibold transition-colors hover:bg-[#f0202b] focus-visible:outline-white">{illPlans.cta}<ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></a>
          </div>
          <p className="t-small mt-5 text-white/65">{plansCopy.noPricing}</p>
        </div>
        <div className="lg:col-span-5">
          <h3 className="t-h3">{illPlans.includedTitle}</h3>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-1">
            {illPlans.included.map((item) => <li key={item} className="t-body flex gap-3 text-white/85"><Check size={18} strokeWidth={2.5} aria-hidden="true" className="mt-1 shrink-0 text-[#ff4a52]" />{item}</li>)}
          </ul>
        </div>
      </div>
    </Container>
  </section>;
}

const addOnIcons = [ShieldCheck, MailX, Network, Mic];

export function IllAddOns() {
  return <section aria-labelledby="ill-addons" className="section-gap bg-white">
    <Container className="grid gap-8 lg:grid-cols-12 lg:gap-16">
      <h2 id="ill-addons" className="t-h2 text-amitel-ink lg:col-span-4"><AccentTitle title={illAddOns.title} accent={illAddOns.accent} /></h2>
      <ul className="border-t border-slate-200 sm:grid sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
        {illAddOns.items.map((item, index) => {
          const Icon = addOnIcons[index];
          return <li key={item.title} className="border-b border-slate-200">
            <Link href={item.href} className="group flex items-center gap-4 py-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amitel-red/10 text-amitel-red transition-colors group-hover:bg-amitel-red group-hover:text-white"><Icon size={21} aria-hidden="true" /></span>
              <span className="min-w-0 flex-1"><span className="t-h4 block text-amitel-ink">{item.title}</span><span className="t-small text-slate-600">{item.text}</span></span>
              <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amitel-red" />
            </Link>
          </li>;
        })}
      </ul>
    </Container>
  </section>;
}
