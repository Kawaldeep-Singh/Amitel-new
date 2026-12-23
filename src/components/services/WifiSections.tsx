"use client";

import Image from "next/image";
import { Activity, ArrowUpDown, ChartColumn, Clock, Gauge, Globe, Headset, HeartPulse, LayoutDashboard, PencilRuler, Router, ShieldCheck, Signal, SlidersHorizontal, Smile, TrendingUp, UserCheck, UserPlus, Users, Wifi, Wrench, Zap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";
import { ServiceHero } from "@/components/services/ServiceHero";
import { SvcTiles, SvcWhat } from "@/components/services/ServiceSections";
import { wifiBenefits, wifiPage, wifiServices, wifiWhat, wifiWhy } from "@/data/services";

/* Managed Office Wi-Fi page (V1), in the order of the client brief. Copy lives in src/data/services.ts. */

/* One icon per line of "Benefits of Managed Wi-Fi", in order. */
export const wifiBenefitIcons = [Wifi, LayoutDashboard, Users, Activity, ShieldCheck, Zap, TrendingUp, Clock, Smile, Signal];

/** The same hero as the other service pages: the red words of the title start the second line. */
export function WifiHero() {
  return <ServiceHero page={wifiPage} photoClass="object-[52%_15%]" />;
}

export function WifiWhat() {
  return <SvcWhat data={wifiWhat} flip />;
}

export function WifiBenefits() {
  return <SvcTiles data={wifiBenefits} icons={wifiBenefitIcons} />;
}

/* One icon per managed Wi-Fi service, in order. */
const wifiServiceIcons = [PencilRuler, Router, LayoutDashboard, Activity, ShieldCheck, UserPlus, ArrowUpDown, Wrench, HeartPulse, ChartColumn];

/**
 * Our Managed Wi-Fi Services, titles only: an access point in the middle sending out signal rings, the ten
 * services five on each side, each joined to it by a short line. On phones and tablets the access point sits
 * on top and the services follow in one or two columns.
 */
export function WifiServices() {
  const half = Math.ceil(wifiServices.items.length / 2);
  return <section aria-label={wifiServices.title} className="section-gap relative isolate overflow-hidden bg-amitel-ink text-white">
    <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_55%,#000_30%,transparent_80%)]" />
    <div aria-hidden="true" className="absolute left-1/2 top-[58%] -z-10 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(229_25_36/.22),transparent_65%)]" />
    <Container>
      <SectionHeader centered light title={wifiServices.title} accent={wifiServices.accent} />

      <div className="relative mt-10 lg:mt-14">
        {/* The access point */}
        <div aria-hidden="true" className="relative mx-auto mb-8 flex size-44 items-center justify-center sm:size-52 lg:absolute lg:left-1/2 lg:top-1/2 lg:mb-0 lg:size-64 lg:-translate-x-1/2 lg:-translate-y-1/2 xl:size-72">
          {[0, 1.2, 2.4].map((delay) => <span key={delay} className="wifi-ring absolute inset-0 rounded-full border border-amitel-red/60" style={{ animationDelay: `${delay}s` }} />)}
          <span className="absolute inset-[18%] rounded-full border border-white/10 bg-white/[.03]" />
          <span className="relative flex size-20 items-center justify-center rounded-[1.75rem] bg-gradient-to-br from-[#ff3b44] to-amitel-red text-white shadow-[0_20px_50px_-12px_rgba(229,25,36,.75)] lg:size-24">
            <Wifi size={40} strokeWidth={2.2} />
            <span className="absolute -bottom-1.5 left-1/2 flex -translate-x-1/2 gap-1">{[0, 1, 2].map((dot) => <span key={dot} className="size-1.5 rounded-full bg-emerald-400" />)}</span>
          </span>
        </div>

        <ol className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-flow-col lg:grid-rows-5 lg:gap-x-[19rem] lg:gap-y-4 xl:gap-x-[21rem]">
          {wifiServices.items.map((item, index) => {
            const Icon = wifiServiceIcons[index] ?? Wifi;
            const left = index < half;
            return <li key={item} className="relative">
              <span aria-hidden="true" className={cn("absolute top-1/2 hidden h-px w-8 lg:block", left ? "-right-8 bg-gradient-to-r from-amitel-red/70 to-white/5" : "-left-8 bg-gradient-to-l from-amitel-red/70 to-white/5")} />
              <Reveal delay={(index % half) * 0.05} className="h-full">
                <div className="group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[.04] p-4 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-amitel-red/60 hover:bg-white/[.08] max-sm:gap-3.5 max-sm:py-3.5 sm:p-5">
                  <span className="flex size-11 shrink-0 sm:size-12 items-center justify-center rounded-xl bg-amitel-red/15 text-[#ff6b71] transition-colors duration-300 group-hover:bg-amitel-red group-hover:text-white"><Icon size={21} aria-hidden="true" /></span>
                  <span className="min-w-0">
                    <span aria-hidden="true" className="block font-display text-xs font-semibold tracking-wider text-white/40">{String(index + 1).padStart(2, "0")}</span>
                    <span className="t-h4 mt-0.5 block text-white">{item}</span>
                  </span>
                </div>
              </Reveal>
            </li>;
          })}
        </ol>
      </div>
    </Container>
  </section>;
}

/* One icon per reason of "Why Choose", in order. */
const wifiWhyIcons = [Wifi, Globe, SlidersHorizontal, UserCheck, Gauge, TrendingUp, Headset];

/**
 * Why Choose, titles only: centred title, the photo as a tall card on the left, the reasons as numbered
 * icon cards on the right; the last reason, support, runs full width on the dark card.
 */
export function WifiWhy() {
  const last = wifiWhy.items.length - 1;
  return <section aria-label={wifiWhy.title} className="section-gap relative overflow-hidden bg-white">
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(ellipse_55%_60%_at_50%_0%,rgba(229,25,36,.07),transparent_70%)]" />
    <Container className="relative">
      <SectionHeader centered oneLine title={wifiWhy.title} accent={wifiWhy.accent} />
      <div className="mt-9 grid gap-4 sm:gap-5 lg:mt-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="relative h-full min-h-72 overflow-hidden rounded-3xl bg-amitel-ink sm:min-h-96">
            <Image src={wifiWhy.image} alt={wifiWhy.alt} fill sizes="(max-width: 1023px) 90vw, 40vw" className="object-cover object-[50%_40%]" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-amitel-ink/45 via-transparent to-transparent" />
            <div aria-hidden="true" className="absolute bottom-5 left-5 flex items-center gap-2.5 rounded-2xl bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur">
              <span className="relative flex size-8 items-center justify-center rounded-xl bg-amitel-red text-white"><Wifi size={16} /></span>
              <span className="flex items-end gap-[3px]">{[8, 12, 16, 20].map((height) => <span key={height} className="w-[4px] rounded-full bg-emerald-500" style={{ height }} />)}</span>
            </div>
          </div>
        </Reveal>
        <ol className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:col-span-7">
          {wifiWhy.items.map((item, index) => {
            const Icon = wifiWhyIcons[index] ?? Wifi;
            const dark = index === last;
            return <li key={item} className={cn("group relative flex items-center gap-4 overflow-hidden rounded-2xl border p-4 transition duration-300 hover:-translate-y-0.5 sm:p-5", dark ? "border-amitel-ink bg-amitel-ink text-white sm:col-span-2" : "border-slate-200/80 bg-amitel-bg hover:border-red-200 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(229,25,36,.35)]")}>
              {dark && <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_120%_at_100%_0%,rgb(229_25_36/.35),transparent_70%)]" />}
              <span className={cn("relative flex size-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300", dark ? "bg-amitel-red text-white" : "bg-white text-amitel-red shadow-sm ring-1 ring-slate-200/80 group-hover:bg-amitel-red group-hover:text-white group-hover:ring-amitel-red")}><Icon size={22} aria-hidden="true" /></span>
              <span className="relative min-w-0">
                <span aria-hidden="true" className={cn("block font-display text-xs font-semibold tracking-wider", dark ? "text-red-300" : "text-amitel-red")}>{String(index + 1).padStart(2, "0")}</span>
                <span className={cn("t-h4 mt-0.5 block", dark ? "text-white" : "text-amitel-ink")}>{item}</span>
              </span>
            </li>;
          })}
        </ol>
      </div>
    </Container>
  </section>;
}
