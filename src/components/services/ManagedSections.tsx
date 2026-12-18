"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Activity, Headset, Router, Server, Wifi, Wrench } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceHero } from "@/components/services/ServiceHero";
import { managedBenefits, managedFeatures, managedGuest, managedPage } from "@/data/services";
import { gsap, ScrollTrigger } from "@/lib/gsap";

gsap.registerPlugin(useGSAP);

/* Managed Internet Leased Line page. Copy lives in src/data/services.ts. */

/** The customer's office on top, the steps Amitel manages for it underneath. */
export function ManagedHero() {
  return <ServiceHero page={managedPage} icons={[Wrench, Activity, Headset]} photoClass="object-[35%_50%] lg:object-[50%_31%]" long />;
}

/** The text scrolls; the photo beside it stays put and changes with the benefit being read. */
export function ManagedBenefits() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const triggers = gsap.utils.toArray<HTMLElement>("[data-benefit]", root.current).map((block, index) => ScrollTrigger.create({
        trigger: block, start: "top 55%", end: "bottom 55%",
        onToggle: (self) => { if (self.isActive) setActive(index); },
      }));
      return () => triggers.forEach((trigger) => trigger.kill());
    });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} aria-label={managedBenefits.title} className="section-gap bg-amitel-bg">
    <Container>
      <SectionHeader title={managedBenefits.title} accent={managedBenefits.accent} centered />
      <div className="mt-10 grid lg:grid-cols-12 lg:gap-16">
        <div className="hidden lg:col-span-6 lg:block">
          <div className="sticky top-24 h-[min(34rem,calc(100svh-8rem))] overflow-hidden rounded-2xl bg-amitel-ink">
            {managedBenefits.items.map((item, index) => <Image key={item.title} src={item.image} alt={active === index ? item.alt : ""} fill sizes="45vw" className={`v2-stack-image object-cover ${active === index ? "is-active" : ""}`} />)}
          </div>
        </div>
        <ul className="grid gap-12 lg:col-span-6 lg:gap-0">
          {managedBenefits.items.map((item, index) => <li key={item.title} data-benefit className="flex flex-col justify-center border-slate-300/70 lg:min-h-[17rem] lg:border-b lg:py-8 lg:first:border-t">
            <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl lg:hidden"><Image src={item.image} alt={item.alt} fill sizes="90vw" className="object-cover" /></div>
            <h3 className={`t-h3 text-amitel-ink transition-colors duration-500 ${active === index ? "lg:text-amitel-red" : ""}`}>{item.title}</h3>
            <p className="t-body mt-3 max-w-xl text-slate-600">{item.text}</p>
          </li>)}
        </ul>
      </div>
    </Container>
  </section>;
}

const tracePath = "M0 88 H110 L130 70 L150 98 L170 84 H270 L290 40 L312 124 L334 66 L350 88 H460 L478 74 L496 96 L512 88 H600";
const equipmentIcons = [Server, Router, Wifi];

/** What the service does, each with a small drawing of it at work. */
export function ManagedFeatures() {
  const { monitoring, support, cloud, equipment } = managedFeatures;
  const card = "flex flex-col justify-between gap-8 rounded-2xl border border-white/12 bg-white/[.05] p-6 sm:p-8";
  const text = "t-body mt-2 max-w-md text-white/75";
  return <section aria-label={managedFeatures.title} className="section-gap bg-amitel-ink text-white">
    <Container>
      <SectionHeader title={managedFeatures.title} accent={managedFeatures.accent} light centered />
      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        <article className={`${card} lg:col-span-7`}>
          <svg aria-hidden="true" viewBox="0 0 600 150" className="w-full" fill="none">
            {[30, 75, 120].map((y) => <path key={y} d={`M0 ${y} H600`} stroke="rgb(255 255 255 / .08)" />)}
            <path d={tracePath} stroke="rgb(255 255 255 / .2)" strokeWidth="2" />
            <path pathLength={100} d={tracePath} stroke="#ff4a52" strokeWidth="3" strokeLinejoin="round" className="svc-trace" />
          </svg>
          <div><h3 className="t-h3">{monitoring.title}</h3><p className={text}>{monitoring.text}</p></div>
        </article>

        <article className="flex flex-col justify-between gap-8 rounded-2xl bg-amitel-red p-6 sm:p-8 lg:col-span-5">
          <ul className="grid gap-2.5">
            {support.steps.map((step, index) => <li key={step} className="t-h4 rounded-xl bg-black/15 px-4 py-3" style={{ marginLeft: `${index * 1.5}rem` }}>{step}</li>)}
          </ul>
          <div><h3 className="t-h3">{support.title}</h3><p className="t-body mt-2 max-w-md text-white">{support.text}</p></div>
        </article>

        <article className={`${card} lg:col-span-5`}>
          <div aria-hidden="true" className="flex items-center gap-2">
            {equipmentIcons.map((Icon, index) => <div key={index} className="flex flex-1 items-center gap-2 last:flex-none">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-amitel-ink"><Icon size={24} /></span>
              {index < 2 && <svg viewBox="0 0 100 6" preserveAspectRatio="none" className="h-1.5 w-0 min-w-0 flex-1" fill="none"><path d="M0 3 H100" stroke="#ff4a52" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="svc-flow" /></svg>}
            </div>)}
          </div>
          <div><h3 className="t-h3">{equipment.title}</h3><p className={text}>{equipment.text}</p></div>
        </article>

        <article className={`${card} lg:col-span-7`}>
          <div aria-hidden="true" className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {Array.from({ length: 16 }, (_, index) => <span key={index} className={`flex h-12 items-end gap-0.5 rounded-lg bg-white/[.07] p-2 ${index > 7 ? "max-sm:hidden" : ""}`}>
              {[0, 1, 2, 3].map((bar) => <span key={bar} className={`flex-1 rounded-sm ${index === 5 ? "bg-[#ff4a52]" : "bg-emerald-400/80"}`} style={{ height: `${35 + ((index * 7 + bar * 23) % 60)}%` }} />)}
            </span>)}
          </div>
          <div><h3 className="t-h3">{cloud.title}</h3><p className={text}>{cloud.text}</p></div>
        </article>
      </div>
    </Container>
  </section>;
}

/** Guest WiFi: choosing a feature changes the screen of the phone beside it. */
export function ManagedGuestWifi() {
  const [active, setActive] = useState(0);
  const { mock } = managedGuest;
  const action = "mt-auto rounded-full bg-amitel-red py-3 text-center text-sm font-semibold text-white";
  return <section aria-labelledby="managed-guest" className="section-gap bg-white">
    <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
      <div className="lg:col-span-6">
        <h2 id="managed-guest" className="t-h2 text-amitel-ink"><AccentTitle title={managedGuest.title} accent={managedGuest.accent} /></h2>
        <p className="t-lead mt-4 max-w-xl text-slate-600">{managedGuest.text}</p>
        <ul className="mt-8 grid gap-2">
          {managedGuest.items.map((item, index) => <li key={item.title}>
            <button type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={`w-full rounded-2xl border p-5 text-left transition-colors duration-300 ${active === index ? "border-amitel-red bg-amitel-red/[.04]" : "border-slate-200 hover:border-slate-400"}`}>
              <span className={`t-h4 block ${active === index ? "text-amitel-red" : "text-amitel-ink"}`}>{item.title}</span>
              <span className="t-body mt-1.5 block text-slate-600">{item.text}</span>
            </button>
          </li>)}
        </ul>
      </div>

      <div className="relative h-[34rem] overflow-hidden rounded-2xl lg:col-span-6 lg:h-[40rem]">
        <Image src={managedGuest.image} alt={managedGuest.alt} fill sizes="(max-width: 1023px) 90vw, 45vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-amitel-ink/35" />
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[29rem] w-[14.5rem] -translate-x-1/2 -translate-y-1/2 rounded-[2.25rem] border-[7px] border-[#0b0f17] bg-white text-amitel-ink shadow-2xl shadow-black/50 lg:left-auto lg:right-10 lg:translate-x-0">
          <span className="absolute left-1/2 top-2 h-4 w-16 -translate-x-1/2 rounded-full bg-[#0b0f17]" />
          <div key={active} className="svc-fade flex h-full flex-col px-4 pb-5 pt-10">
            <p className="flex items-center gap-2 text-sm font-semibold"><span className="flex size-7 items-center justify-center rounded-lg bg-amitel-red text-white"><Wifi size={14} /></span>{mock.brand}</p>
            {active === 0 && <>
              <p className="mt-5 font-display text-lg font-semibold leading-snug">{mock.welcome}</p>
              <p className="mt-5 text-sm text-slate-600">{mock.question}</p>
              <div className="mt-2 grid gap-2">{mock.answers.map((answer, index) => <span key={answer} className={`rounded-lg border px-3 py-2 text-sm ${index === 0 ? "border-amitel-red font-semibold text-amitel-red" : "border-slate-200"}`}>{answer}</span>)}</div>
              <span className={action}>{mock.connect}</span>
            </>}
            {active === 1 && <>
              <p className="mt-5 font-display text-lg font-semibold leading-snug">{mock.visits}</p>
              <div className="mt-4 flex h-32 items-end gap-1.5">{[45, 62, 50, 74, 88, 100, 70].map((height, index) => <span key={index} className={`flex-1 rounded-t ${index === 5 ? "bg-amitel-red" : "bg-slate-300"}`} style={{ height: `${height}%` }} />)}</div>
              <div className="mt-6 grid gap-3">{[80, 55, 35].map((width) => <span key={width} className="flex items-center gap-2"><span className="size-6 rounded-full bg-slate-200" /><span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100"><span className="block h-full rounded-full bg-amitel-ink" style={{ width: `${width}%` }} /></span></span>)}</div>
            </>}
            {active === 2 && <>
              <div className="mt-6 grid gap-2.5">{mock.groups.map((group, index) => <span key={group} className={`rounded-xl px-3 py-3 text-sm font-semibold ${index === 3 ? "bg-amitel-ink text-white" : "bg-slate-100"}`}>{group}</span>)}</div>
              <span className={action}>{mock.campaign}</span>
            </>}
          </div>
        </div>
      </div>
    </Container>
  </section>;
}
