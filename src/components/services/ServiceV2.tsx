"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpDown, Cable, Check, ChevronRight, Headset, MapPin, Phone, ShieldCheck, TrendingUp, type LucideIcon } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { clientCommitment, clientConnect } from "@/data/client";
import { contact } from "@/data/home";
import { managedBenefitIcons } from "@/components/services/ManagedSections";
import { wifiBenefitIcons } from "@/components/services/WifiSections";
import { illPage, illPlans, illReasons, illWhat, illWhy, managedBenefits, managedPage, managedWhat, managedWhy, wifiBenefits, wifiPage, wifiServices, wifiWhat, wifiWhy } from "@/data/services";
import { countAttr, countUp } from "@/lib/countUp";
import { gsap } from "@/lib/gsap";
import { routes, v2Routes } from "@/lib/routes";

gsap.registerPlugin(useGSAP);

/* Design V2 of the service pages: same copy as V1 (src/data/services.ts), different layout. */

const number = (index: number) => String(index + 1).padStart(2, "0");

/** Floating V1 / V2 toggle: shows the same service page in the other design. */
export function ServiceVariantSwitch({ current, page }: { current: "v1" | "v2"; page: "ill" | "managedIll" | "wifi" }) {
  const links = [{ key: "v1", href: routes[page] }, { key: "v2", href: v2Routes[page] }];
  return <nav aria-label="Design variants" className="fixed bottom-5 left-5 z-40 flex items-center gap-1 rounded-full border border-white/10 bg-[#0b0f17]/90 p-1 text-xs font-semibold uppercase tracking-[.14em] shadow-xl backdrop-blur">
    {links.map(({ key, href }) => <Link key={key} href={href} aria-current={current === key ? "page" : undefined} className={`rounded-full px-4 py-2 transition-colors ${current === key ? "bg-white text-[#0b0f17]" : "text-white/75 hover:text-white"}`}>{key}</Link>)}
  </nav>;
}

type HeroPage = { label?: string; title: string; accent: string; subtitle: string; text: string; stages?: { title: string; text: string }[] };

/** Full-width photo hero: the title large on the left, the subline and buttons in a glass card, optional steps along the bottom. */
function HeroV2({ page, image, imageClass }: { page: HeroPage; image: string; imageClass?: string }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .fromTo(q("[data-v2-photo]"), { scale: 1.14 }, { scale: 1, duration: 2.4, ease: "power3.out" }, 0)
        .fromTo(q("[data-hero-line]"), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 1.1 }, 0.1)
        .fromTo(q("[data-hero-fade]"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.35);
    });
    return () => mm.revert();
  }, { scope: root });
  const stages = page.stages ?? [];

  return <section ref={root} className="hero-sky relative isolate overflow-hidden bg-amitel-ink text-white">
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div data-v2-photo className="absolute inset-0"><Image src={image} alt="" fill preload sizes="100vw" className={`object-cover ${imageClass ?? ""}`} /></div>
      <div className="absolute inset-0 bg-gradient-to-r from-amitel-ink via-amitel-ink/85 to-amitel-ink/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-amitel-ink via-transparent to-amitel-ink/50" />
    </div>
    <Container className="pb-10 pt-8 sm:pt-10 lg:pb-14">
      <nav aria-label="Breadcrumb" data-hero-fade>
        <ol className="flex flex-wrap items-center gap-2 text-sm text-white/70">
          <li><Link href={routes.home} className="transition-colors hover:text-white">Home</Link></li>
          <li aria-hidden="true"><ChevronRight size={14} /></li>
          <li aria-current="page" className="text-white">{page.label ?? page.title}</li>
        </ol>
      </nav>
      <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          <span aria-hidden="true" data-hero-fade className="mb-6 block h-1 w-16 rounded-full bg-amitel-red" />
          <h1 data-hero-line className="t-title max-w-[10em] text-balance"><AccentTitle title={page.title} accent={page.accent} light /></h1>
          <h2 data-hero-fade className="t-h3 mt-5 text-white/90">{page.subtitle}</h2>
        </div>
        <div data-hero-fade className="hero-sky-card rounded-3xl p-6 sm:p-8 lg:col-span-5">
          <p className="t-lead text-white/85">{page.text}</p>
          <div className="mt-6 flex flex-wrap gap-3 max-sm:flex-nowrap max-sm:gap-2">
            <a href="#feasibility" className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-amitel-red px-7 text-base font-semibold text-white transition-colors hover:bg-[#f0202b] max-sm:h-12 max-sm:flex-1 max-sm:justify-center max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[clamp(0.8125rem,3.7vw,0.9375rem)]">{clientConnect.title}<ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></a>
            <a href={contact.phoneHref} className="inline-flex h-14 items-center gap-2.5 rounded-full border border-white/30 px-6 text-base font-semibold text-white transition-colors hover:border-white/70 hover:bg-white/10 max-sm:h-12 max-sm:flex-1 max-sm:justify-center max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[clamp(0.8125rem,3.7vw,0.9375rem)]"><Phone size={16} aria-hidden="true" />{contact.phoneDisplay}</a>
          </div>
        </div>
      </div>
      {stages.length > 0 && <ol data-hero-fade className="mt-10 grid border-t border-white/20 sm:grid-cols-3">
        {stages.map((stage, index) => <li key={stage.title} className="flex gap-4 border-white/20 py-5 max-sm:border-b sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0">
          <span aria-hidden="true" className="font-display text-sm font-semibold text-[#ff4a52]">{number(index)}</span>
          <div><h3 className="t-h4">{stage.title}</h3><p className="t-small mt-1 text-white/75">{stage.text}</p></div>
        </li>)}
      </ol>}
    </Container>
  </section>;
}

/* ================= Internet Leased Line ================= */

export function IllHeroV2() {
  return <HeroV2 page={illPage} image="/images/services/ill-hero-fiber.jpg" imageClass="-scale-x-100" />;
}

type What = { title: string; accent: string; lead?: string; paragraphs: string[] };

/** The question on one line, its answer (when the brief has one) on the next, then the two paragraphs side by side under a live line. */
function WhatV2({ data }: { data: What }) {
  return <section aria-label={data.title} className="section-gap bg-white">
    <Container>
      <h2 className="t-h2 text-center text-amitel-ink"><AccentTitle title={data.title} accent={data.accent} /></h2>
      {data.lead && <Reveal><p className="t-h3 mt-4 text-center text-slate-700">{data.lead}</p></Reveal>}
      <svg aria-hidden="true" viewBox="0 0 1000 8" preserveAspectRatio="none" fill="none" className="mt-10 h-2 w-full">
        <path d="M0 4 H1000" stroke="#e2e8f0" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d="M0 4 H1000" stroke="#e51924" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="svc-flow" />
      </svg>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:gap-16">
        {data.paragraphs.map((paragraph, index) => <Reveal key={paragraph} delay={index * 0.1}><p className="t-body text-slate-600">{paragraph}</p></Reveal>)}
      </div>
    </Container>
  </section>;
}

export function IllWhatV2() {
  return <WhatV2 data={illWhat} />;
}

const reasonIcons = [Cable, ArrowUpDown, ShieldCheck, MapPin, TrendingUp, Headset];

/** Six reasons in one ruled grid; a cell turns red under the pointer. */
export function IllReasonsV2() {
  return <section aria-label={illReasons.title} className="section-gap bg-amitel-bg">
    <Container>
      <SectionHeader title={illReasons.title} accent={illReasons.accent} centered />
      <Reveal className="mt-10">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 lg:grid-cols-3">
          {illReasons.items.map((item, index) => {
            const Icon = reasonIcons[index];
            return <li key={item} className="group flex min-h-44 flex-col justify-between gap-8 bg-white p-5 transition-colors duration-300 hover:bg-amitel-red hover:text-white sm:min-h-56 sm:p-8">
              <div className="flex items-start justify-between">
                <Icon aria-hidden="true" strokeWidth={1.5} className="size-10 text-amitel-red transition-colors duration-300 group-hover:text-white sm:size-12" />
                <span aria-hidden="true" className="font-display text-sm font-semibold text-slate-400 transition-colors duration-300 group-hover:text-white/80">{number(index)}</span>
              </div>
              <h3 className="t-h3 text-amitel-ink transition-colors duration-300 group-hover:text-white">{item}</h3>
            </li>;
          })}
        </ul>
      </Reveal>
    </Container>
  </section>;
}

/** Speed dial: pick a speed, the gauge fills and the plan beside it changes. The last stop is for anything above 1000 Mbps. */
export function IllPlansV2() {
  const [active, setActive] = useState(2);
  const { items, more, unit } = illPlans;
  const plan = items[active];
  const stops = items.length + 1;
  const enquire = () => {
    window.dispatchEvent(new CustomEvent("amitel:product", { detail: illPage.label }));
    if (plan) window.dispatchEvent(new CustomEvent("amitel:plan", { detail: { bandwidth: `${plan.speed} ${unit}` } }));
  };
  return <section id="plans" aria-label={illPlans.title} className="section-gap bg-amitel-ink text-white">
    <Container>
      {/* Title and description centred, each on one line on large screens */}
      <div className="text-center">
        <h2 className="t-h2 lg:whitespace-nowrap"><AccentTitle title={illPlans.title} accent={illPlans.accent} light /></h2>
        <p className="t-lead mt-4 text-slate-300 lg:whitespace-nowrap">{illPlans.text}</p>
      </div>
      <div role="group" aria-label={illPlans.title} className="mt-10 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
        {[...items.map((item) => item.speed), `${items[items.length - 1].speed}+`].map((speed, index) => <button
          key={speed} type="button" aria-pressed={index === active} onClick={() => setActive(index)}
          className={`min-w-[5.5rem] flex-1 rounded-2xl border px-3 py-4 text-center transition-colors duration-300 focus-visible:outline-white ${index === active ? "border-amitel-red bg-amitel-red" : "border-white/15 bg-white/[.05] text-white/85 hover:border-white/40"}`}
        >
          <span className="block font-display text-xl font-semibold leading-none sm:text-2xl">{speed}</span>
          <span className="mt-1.5 block text-sm">{unit}</span>
        </button>)}
      </div>

      <div className="mt-4 grid overflow-hidden rounded-3xl border border-white/12 bg-white/[.05] lg:grid-cols-12">
        <div className="relative flex flex-col items-center justify-center border-white/12 p-8 max-lg:border-b lg:col-span-5 lg:border-r lg:p-10">
          <svg aria-hidden="true" viewBox="0 0 220 124" fill="none" className="w-full max-w-sm">
            <path d="M14 114 A96 96 0 0 1 206 114" stroke="rgb(255 255 255 / .12)" strokeWidth="14" strokeLinecap="round" />
            <path d="M14 114 A96 96 0 0 1 206 114" pathLength={100} stroke="#e51924" strokeWidth="14" strokeLinecap="round" strokeDasharray={`${((active + 1) / stops) * 100} 100`} className="svc-gauge" />
          </svg>
          <p aria-live="polite" className="-mt-16 text-center sm:-mt-20">
            <span className="t-title block">{plan ? plan.speed : `${items[items.length - 1].speed}+`}</span>
            <span className="t-h4 text-white/75">{unit}</span>
          </p>
        </div>
        <div key={active} className="svc-fade flex flex-col p-6 sm:p-8 lg:col-span-7 lg:p-10">
          {plan ? <>
            <h3 className="t-h3">{plan.ideal}</h3>
            <ul className="mb-8 mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {plan.points.map((point) => <li key={point} className="t-body flex gap-3 text-white/85"><Check size={18} strokeWidth={2.5} aria-hidden="true" className="mt-1 shrink-0 text-[#ff4a52]" />{point}</li>)}
            </ul>
            <a href="#feasibility" onClick={enquire} className="group mt-auto inline-flex h-14 items-center gap-2.5 self-start rounded-full bg-amitel-red px-7 text-base font-semibold transition-colors hover:bg-[#f0202b] focus-visible:outline-white">{illPlans.cta}<ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></a>
          </> : <>
            <h3 className="t-h3">{more.title}</h3>
            <p className="t-body mb-8 mt-4 text-white/85">{more.text}</p>
            <a href="#feasibility" className="group mt-auto inline-flex h-14 items-center gap-2.5 self-start rounded-full bg-amitel-red px-7 text-base font-semibold transition-colors hover:bg-[#f0202b] focus-visible:outline-white">{more.cta}<ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></a>
          </>}
        </div>
      </div>
    </Container>
  </section>;
}

type List = { title: string; accent: string; items: string[] };

/** The points as numbered pills on the red band. */
function PillsV2({ data }: { data: List }) {
  return <section aria-label={data.title} className="section-gap bg-amitel-red-dark text-white">
    <Container>
      <h2 className="t-h2 text-center">{data.title}</h2>
      <ol className="mt-10 flex flex-wrap justify-center gap-3">
        {data.items.map((item, index) => <li key={item}>
          <Reveal delay={(index % 4) * 0.04}>
            <span className="flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-6 text-amitel-ink shadow-lg shadow-black/10 transition-transform duration-300 hover:-translate-y-1">
              <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amitel-ink font-display text-sm font-semibold text-white">{number(index)}</span>
              <span className="t-h4">{item}</span>
            </span>
          </Reveal>
        </li>)}
      </ol>
    </Container>
  </section>;
}

export function IllWhyV2() {
  return <PillsV2 data={illWhy} />;
}

/** The counting numbers of the home page, set large on the dark band. */
export function CommitmentV2() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => countUp(root.current));
    return () => media.revert();
  }, { scope: root });
  return <section ref={root} aria-label={clientCommitment.title} className="section-gap bg-amitel-ink text-white">
    <Container>
      <SectionHeader title={clientCommitment.title} accent="Our Commitment." description={clientCommitment.text} light centered />
      <dl className="mt-10 grid grid-cols-2 border-t border-white/15 lg:grid-cols-5">
        {clientCommitment.stats.map((stat) => <div key={stat.label} className="flex flex-col border-b border-white/15 py-7 odd:pr-4 max-lg:even:border-l max-lg:even:pl-5 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0">
          <dt className="t-small mt-2 text-white/75">{stat.label}</dt>
          <dd className="t-title order-first"><span data-count={countAttr(stat.value)}>{stat.value}</span></dd>
        </div>)}
      </dl>
    </Container>
  </section>;
}

/* ================= Managed Leased Line and Managed Office Wi-Fi ================= */

type Grid = List & { subtitle?: string; text?: string; label?: string };

/** A list of the brief in one ruled grid, five to a row; a cell turns red under the pointer. */
function GridV2({ data, icons }: { data: Grid; icons: LucideIcon[] }) {
  return <section aria-label={data.title} className="section-gap bg-amitel-bg">
    <Container>
      {/* One line on large screens */}
      <h2 className="t-h2 text-center text-amitel-ink lg:whitespace-nowrap"><AccentTitle title={data.title} accent={data.accent} /></h2>
      {data.subtitle && <p className="t-h3 mt-6 text-center text-amitel-ink">{data.subtitle}</p>}
      {data.text && <p className="t-lead mx-auto mt-3 max-w-3xl text-center text-slate-600">{data.text}</p>}
      {data.label && <h3 className="mt-10 text-center"><span className="t-label inline-block rounded-full bg-amitel-ink px-5 py-2 text-white">{data.label}</span></h3>}
      <Reveal className={data.label ? "mt-6" : "mt-10"}>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:grid-cols-5">
          {data.items.map((item, index) => {
            const Icon = icons[index];
            return <li key={item} className="group flex min-h-44 flex-col justify-between gap-8 bg-white p-5 transition-colors duration-300 hover:bg-amitel-red hover:text-white sm:min-h-52 sm:p-6">
              <div className="flex items-start justify-between">
                <Icon aria-hidden="true" strokeWidth={1.5} className="size-9 text-amitel-red transition-colors duration-300 group-hover:text-white sm:size-10" />
                <span aria-hidden="true" className="font-display text-sm font-semibold text-slate-400 transition-colors duration-300 group-hover:text-white/80">{number(index)}</span>
              </div>
              <p className="t-h4 text-amitel-ink transition-colors duration-300 group-hover:text-white">{item}</p>
            </li>;
          })}
        </ul>
      </Reveal>
    </Container>
  </section>;
}

/** A numbered list on the dark band: two columns of ruled rows, each led by its large number. */
function RowsV2({ data }: { data: List }) {
  return <section aria-label={data.title} className="section-gap bg-amitel-ink text-white">
    <Container>
      <SectionHeader title={data.title} accent={data.accent} light centered />
      <ol className="mt-10 grid border-t border-white/15 sm:grid-cols-2 sm:gap-x-12 lg:gap-x-20">
        {data.items.map((item, index) => <li key={item} className="border-b border-white/15">
          <Reveal delay={(index % 2) * 0.06} className="group flex items-center gap-5 py-6 sm:gap-7">
            <span aria-hidden="true" className="t-h2 w-[1.6em] shrink-0 text-white/25 transition-colors duration-500 group-hover:text-[#ff4a52]">{number(index)}</span>
            <span className="t-h4">{item}</span>
          </Reveal>
        </li>)}
      </ol>
    </Container>
  </section>;
}

export function ManagedHeroV2() {
  return <HeroV2 page={managedPage} image="/images/solutions/managed-ill-technician.jpg" imageClass="object-[70%_50%]" />;
}
export function ManagedWhatV2() { return <WhatV2 data={managedWhat} />; }
export function ManagedBenefitsV2() { return <GridV2 data={managedBenefits} icons={managedBenefitIcons} />; }
export function ManagedWhyV2() { return <PillsV2 data={managedWhy} />; }

export function WifiHeroV2() {
  return <HeroV2 page={wifiPage} image="/images/solutions/managed-wifi-router.jpg" imageClass="object-[60%_50%]" />;
}
export function WifiWhatV2() { return <WhatV2 data={wifiWhat} />; }
export function WifiBenefitsV2() { return <GridV2 data={wifiBenefits} icons={wifiBenefitIcons} />; }
export function WifiServicesV2() { return <RowsV2 data={wifiServices} />; }
export function WifiWhyV2() { return <PillsV2 data={wifiWhy} />; }
