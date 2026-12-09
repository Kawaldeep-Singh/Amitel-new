"use client";

import { useRef } from "react";
import { ArrowDownUp, ArrowUpRight, ChartNoAxesColumnIncreasing, Headset, ShieldCheck } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageOrPlaceholder } from "@/components/ui/ImageOrPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UPTIME_SLA, whyCopy } from "@/data/home";
import { gsap } from "@/lib/gsap";

gsap.registerPlugin(useGSAP);

function spotlight(event: React.PointerEvent<HTMLDivElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
}

export function WhyBento() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const bars = root.current?.querySelectorAll(".uptime-bar");
    if (!bars) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(bars, { scaleY: 0 }, { scaleY: 1, transformOrigin: "bottom", duration: .55, stagger: .035, ease: "power2.out", scrollTrigger: { trigger: root.current, start: "top 60%", once: true } });
    });
    return () => media.revert();
  }, { scope: root });

  return <section id="why-us" ref={root} className="bg-white py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader eyebrow={whyCopy.eyebrow} title={whyCopy.title} />
      <div className="mt-10 sm:mt-12 grid auto-rows-[minmax(190px,auto)] items-stretch gap-6 md:grid-cols-2 lg:grid-cols-12">
        <Reveal className="lg:col-span-6 lg:row-span-2">
          <article onPointerMove={spotlight} className="spotlight-card group relative flex h-full min-h-[420px] overflow-hidden rounded-2xl bg-amitel-ink p-6 sm:p-8">
            <ImageOrPlaceholder src={whyCopy.supportImage} alt={whyCopy.supportAlt} className="absolute inset-0" imageClassName="opacity-55 transition duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-amitel-ink via-amitel-ink/45 to-amitel-ink/10" />
            <div className="relative z-10 mt-auto max-w-md"><Headset className="mb-5 size-7 text-red-300" aria-hidden="true"/><h3 className="font-display text-lg font-semibold text-white sm:text-xl">{whyCopy.support}</h3></div>
          </article>
        </Reveal>
        <Reveal delay={.06} className="lg:col-span-3">
          <article onPointerMove={spotlight} className="spotlight-card h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between"><ShieldCheck className="size-6 text-amitel-red" aria-hidden="true"/><ChartNoAxesColumnIncreasing className="size-5 text-slate-300" aria-hidden="true"/></div>
            <div className="mt-6 flex h-12 items-end gap-1.5" aria-hidden="true">{[45,72,52,88,66,94,76,83,57,100,74,89,62,92,69,84].map((height,index)=><span key={index} className="uptime-bar flex-1 origin-bottom rounded-t-sm bg-amitel-red/70" style={{height:`${height}%`}}/>)}</div>
            <p className="mt-4 font-mono text-3xl font-semibold tracking-[-.06em] text-amitel-ink">{UPTIME_SLA}</p><p className="mt-1 text-sm text-slate-500">{whyCopy.uptime}</p>
          </article>
        </Reveal>
        <Reveal delay={.1} className="lg:col-span-3">
          <article onPointerMove={spotlight} className="spotlight-card h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="font-mono text-3xl text-amitel-ink sm:text-4xl">{whyCopy.deliveryPeriod}</p><p className="mt-2 text-sm leading-6 text-slate-500">{whyCopy.delivery}</p>
            <div aria-hidden="true" className="mt-7 flex items-center gap-2"><span className="size-2 rounded-full bg-amitel-red"/><span className="h-px flex-1 bg-slate-200"/></div>
          </article>
        </Reveal>
        <Reveal delay={.04} className="lg:col-span-3">
          <article onPointerMove={spotlight} className="spotlight-card h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <ArrowDownUp className="size-7 text-amitel-red" aria-hidden="true"/><h3 className="mt-7 max-w-xs font-display text-lg font-semibold leading-snug text-amitel-ink sm:text-xl">{whyCopy.symmetric}</h3>
          </article>
        </Reveal>
        <Reveal delay={.08} className="lg:col-span-3">
          <article onPointerMove={spotlight} className="group relative flex min-h-56 items-end overflow-hidden rounded-2xl bg-amitel-navy p-6">
            <ImageOrPlaceholder src={whyCopy.engineersImage} alt={whyCopy.engineersAlt} className="absolute inset-0" imageClassName="opacity-55 transition duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 30vw" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-amitel-ink/95 to-transparent" />
            <h3 className="relative font-display text-lg font-semibold leading-snug text-white sm:text-xl">{whyCopy.latency}</h3>
          </article>
        </Reveal>
        <Reveal delay={.12} className="lg:col-span-3">
          <article onPointerMove={spotlight} className="spotlight-card flex h-full flex-col justify-between rounded-2xl bg-amitel-red p-6 text-white shadow-[0_14px_40px_rgba(229,25,36,.18)]">
            <ArrowUpRight className="size-6" aria-hidden="true"/><div><h3 className="font-display text-lg font-semibold sm:text-xl">{whyCopy.contract}</h3><Button href="#feasibility" variant="secondary" className="mt-5 min-h-10 px-4 py-2 text-xs">{whyCopy.cta}<ArrowUpRight size={14} aria-hidden="true"/></Button></div>
          </article>
        </Reveal>
        <Reveal delay={.16} className="lg:col-span-6">
          <article onPointerMove={spotlight} className="spotlight-card flex h-full min-h-48 flex-col justify-between gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-end sm:p-8">
            <div><p className="mb-3 text-xs font-semibold uppercase tracking-wider text-amitel-red">{whyCopy.included}</p><h3 className="max-w-lg font-display text-lg font-semibold text-amitel-ink sm:text-xl">{whyCopy.staticIp} <span className="text-slate-400">+</span> {whyCopy.report}</h3></div>
            <div className="flex shrink-0 flex-wrap gap-2"><span className="rounded-full bg-amitel-bg px-3 py-2 text-[10px] font-bold uppercase tracking-wide text-slate-600">{whyCopy.staticIpLabel}</span><span className="rounded-full bg-amitel-bg px-3 py-2 text-[10px] font-bold uppercase tracking-wide text-slate-600">{whyCopy.reportLabel}</span></div>
          </article>
        </Reveal>
      </div>
    </Container>
  </section>;
}


