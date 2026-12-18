"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpDown, Cable, Check, Headset, MapPin, Rocket, ShieldCheck, TrendingUp } from "lucide-react";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceHero } from "@/components/services/ServiceHero";
import { illPage, illPlans, illReasons, illWhat, illWhy } from "@/data/services";

/* Internet Leased Line page, in the order of the client brief. Copy lives in src/data/services.ts. */

/** Title, subtitle and subline of the brief above an office photo. */
export function IllHero() {
  return <ServiceHero page={illPage} photoClass="object-[30%_50%] lg:object-[50%_72%]" />;
}

/** The definition, word for word from the brief, beside a photo. */
export function IllWhat() {
  return <section aria-label={illWhat.title} className="section-gap bg-white">
    <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
      <div className="lg:col-span-5">
        <SectionHeader title={illWhat.title} accent={illWhat.accent} />
        <p className="t-h4 mt-6 border-l-[3px] border-amitel-red pl-4 text-amitel-ink">{illWhat.lead}</p>
        {illWhat.paragraphs.map((paragraph) => <p key={paragraph} className="t-body mt-5 text-slate-600">{paragraph}</p>)}
      </div>

      <Reveal className="lg:col-span-7">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-amitel-ink lg:aspect-[16/11]"><Image src={illWhat.image} alt={illWhat.alt} fill sizes="(max-width: 1023px) 90vw, 52vw" className="object-cover" /></div>
      </Reveal>
    </Container>
  </section>;
}

const reasonIcons = [Cable, ArrowUpDown, ShieldCheck, MapPin, TrendingUp, Headset];

/** Six reasons as numbered tiles on the dark band. */
export function IllReasons() {
  return <section aria-label={illReasons.title} className="section-gap bg-amitel-ink text-white">
    <Container>
      <SectionHeader title={illReasons.title} accent={illReasons.accent} light centered />
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
        {illReasons.items.map((item, index) => {
          const Icon = reasonIcons[index];
          return <li key={item}>
            <Reveal delay={(index % 3) * 0.06} className="h-full">
              <div className="group flex h-full flex-col gap-8 rounded-2xl border border-white/12 bg-white/[.05] p-5 transition-colors duration-300 hover:border-amitel-red/70 hover:bg-white/[.08] sm:gap-10 sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-amitel-red transition-transform duration-300 group-hover:-translate-y-1 sm:size-14"><Icon size={24} aria-hidden="true" /></span>
                  <span aria-hidden="true" className="font-display text-sm font-semibold text-white/40">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="t-h3">{item}</h3>
              </div>
            </Reveal>
          </li>;
        })}
      </ul>
    </Container>
  </section>;
}

/** One card per speed; its button fills the plan into the form below. The last card is for anything above 1000 Mbps. */
export function IllPlans() {
  const enquire = (speed: string) => {
    window.dispatchEvent(new CustomEvent("amitel:product", { detail: illPage.label }));
    window.dispatchEvent(new CustomEvent("amitel:plan", { detail: { bandwidth: `${speed} ${illPlans.unit}` } }));
  };
  const { more } = illPlans;
  return <section id="plans" aria-label={illPlans.title} className="section-gap bg-amitel-bg">
    <Container>
      {/* Title and description centred, each on one line on large screens */}
      <div className="text-center">
        <h2 className="t-h2 text-amitel-ink lg:whitespace-nowrap"><AccentTitle title={illPlans.title} accent={illPlans.accent} /></h2>
        <p className="t-lead mt-4 text-slate-600 lg:whitespace-nowrap">{illPlans.text}</p>
      </div>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {illPlans.items.map((plan, index) => <li key={plan.speed}>
          <Reveal delay={(index % 4) * 0.05} className="h-full">
            <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-amitel-red hover:shadow-xl hover:shadow-slate-900/10">
              <p className="t-label text-amitel-red">{plan.ideal}</p>
              <h3 className="mt-4 flex items-baseline gap-2 text-amitel-ink"><span className="t-stat">{plan.speed}</span><span className="t-h4 text-slate-600">{illPlans.unit}</span></h3>
              {/* Speed gauge: one more bar lit on each card */}
              <div aria-hidden="true" className="mt-4 flex gap-1">{illPlans.items.map((step, bar) => <span key={step.speed} className={`h-1.5 flex-1 rounded-full ${bar <= index ? "bg-amitel-red" : "bg-slate-200"}`} />)}</div>
              <ul className="mb-7 mt-6 grid gap-2.5">
                {plan.points.map((point) => <li key={point} className="t-small flex gap-2.5 text-slate-600"><Check size={17} strokeWidth={2.5} aria-hidden="true" className="mt-0.5 shrink-0 text-amitel-red" />{point}</li>)}
              </ul>
              <a href="#feasibility" onClick={() => enquire(plan.speed)} aria-label={`${illPlans.cta}: ${plan.speed} ${illPlans.unit}`} className="mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-full border border-slate-300 text-base font-semibold text-amitel-ink transition-colors group-hover:border-amitel-red group-hover:bg-amitel-red group-hover:text-white">{illPlans.cta}<ArrowRight size={16} aria-hidden="true" /></a>
            </article>
          </Reveal>
        </li>)}
        <li>
          <Reveal delay={0.15} className="h-full">
            <article className="relative isolate flex h-full flex-col overflow-hidden rounded-2xl bg-amitel-ink p-6 text-white">
              <span aria-hidden="true" className="absolute -right-16 -top-16 -z-10 size-56 rounded-full bg-amitel-red/30 blur-3xl" />
              <span className="flex size-12 items-center justify-center rounded-xl bg-amitel-red"><Rocket size={22} aria-hidden="true" /></span>
              <h3 className="t-h3 mt-6">{more.title}</h3>
              <p className="t-body mb-7 mt-3 text-white/75">{more.text}</p>
              <a href="#feasibility" className="group mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-full bg-amitel-red text-base font-semibold transition-colors hover:bg-[#f0202b] focus-visible:outline-white">{more.cta}<ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></a>
            </article>
          </Reveal>
        </li>
      </ul>
    </Container>
  </section>;
}

/** Eleven points as a numbered list beside a photo that stays in view. */
export function IllWhy() {
  return <section aria-label={illWhy.title} className="section-gap bg-white">
    <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <SectionHeader title={illWhy.title} accent={illWhy.accent} />
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl bg-amitel-ink"><Image src={illWhy.image} alt={illWhy.alt} fill sizes="(max-width: 1023px) 90vw, 40vw" className="object-cover" /></div>
        </div>
      </div>
      <ol className="border-t border-slate-200 sm:grid sm:grid-cols-2 sm:gap-x-10 lg:col-span-7">
        {illWhy.items.map((item, index) => <li key={item} className="group flex items-center gap-4 border-b border-slate-200 py-5">
          <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amitel-red/10 font-display text-sm font-semibold text-amitel-red transition-colors duration-300 group-hover:bg-amitel-red group-hover:text-white">{String(index + 1).padStart(2, "0")}</span>
          <span className="t-h4 text-amitel-ink">{item}</span>
        </li>)}
      </ol>
    </Container>
  </section>;
}
