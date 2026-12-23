"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Activity, AppWindow, BrickWall, Bug, Building2, Cable, Check, Contact, Eye, Filter, GlobeLock, Headset, LayoutDashboard, Layers,
  LockKeyhole, MonitorCheck, MonitorSmartphone, Network, PencilRuler, PiggyBank, Radar, Router, ScanSearch, Server, ShieldAlert,
  ShieldCheck, ShieldPlus, TrendingUp, Waypoints, Workflow, Wrench, type LucideIcon,
} from "lucide-react";
import { ServiceHero } from "@/components/services/ServiceHero";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { networkGet, networkPage, networkWhat, networkWhy, securityGet, securityLayers, securityPage, securityWhat, securityWhy } from "@/data/services";
import { cn } from "@/lib/utils";

/* Office Network Solutions and Security Solutions pages. The hero is the leased line one; copy lives in src/data/services.ts. */

const number = (index: number) => String(index + 1).padStart(2, "0");

type What = { title: string; accent: string; paragraphs: string[]; image: string; alt: string };
type List = { title: string; accent: string; items: string[] };
type Why = List & { image: string; alt: string };

/** The definition of the brief: a photo, then its two paragraphs as numbered cards joined by a red line. */
function SolWhat({ data }: { data: What }) {
  return <section aria-label={data.title} className="section-gap bg-white">
    <Container>
      <SectionHeader title={data.title} accent={data.accent} centered oneLine />
      <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        <Reveal className="lg:col-span-5">
          <div className="relative h-full">
            <span aria-hidden="true" className="absolute -left-4 -top-4 hidden h-1/2 w-1/2 rounded-3xl border-2 border-amitel-red/30 lg:block" />
            <div className="relative aspect-[4/3] h-full overflow-hidden rounded-2xl bg-amitel-ink lg:aspect-auto lg:min-h-[22rem]"><Image src={data.image} alt={data.alt} fill sizes="(max-width: 1023px) 90vw, 38vw" className="object-cover" /></div>
          </div>
        </Reveal>
        <ol className="relative grid gap-5 lg:col-span-7">
          <span aria-hidden="true" className="absolute bottom-10 left-[2.1rem] top-10 hidden w-0.5 sm:block bg-gradient-to-b from-amitel-red to-amitel-red/10 sm:left-[2.1rem]" />
          {data.paragraphs.map((paragraph, index) => <li key={paragraph} className="relative">
            <Reveal delay={index * 0.08}>
              <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-amitel-bg p-5 max-lg:items-center max-lg:text-center sm:flex-row sm:items-start sm:gap-6 sm:p-7 sm:text-left">
                <span aria-hidden="true" className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-amitel-red font-display text-sm font-semibold text-white ring-4 ring-white sm:size-11">{number(index)}</span>
                <p className="t-body text-slate-600 sm:text-[1.0625rem]">{paragraph}</p>
              </div>
            </Reveal>
          </li>)}
        </ol>
      </div>
    </Container>
  </section>;
}

/** "What You Get": nine services as one ruled grid, three by three on large screens. */
function SolGet({ data, icons }: { data: List; icons: LucideIcon[] }) {
  return <section aria-label={data.title} className="section-gap bg-amitel-bg">
    <Container>
      <SectionHeader title={data.title} accent={data.accent} centered oneLine />
      <ul className="mt-10 grid overflow-hidden rounded-3xl border border-slate-200 bg-white sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
        {data.items.map((item, index) => {
          const Icon = icons[index];
          return <li key={item} className="group relative border-b border-slate-200 transition-colors duration-300 hover:bg-amitel-ink sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0 last:border-b-0 lg:[&:nth-last-child(-n+3)]:border-b-0">
            <Reveal delay={(index % 3) * 0.06} className="h-full">
              <div className="flex h-full items-center gap-4 p-5 sm:flex-col sm:items-start sm:gap-10 sm:p-7 lg:p-8">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amitel-red/10 text-amitel-red transition-colors duration-300 group-hover:bg-amitel-red group-hover:text-white"><Icon size={22} aria-hidden="true" /></span>
                <p className="t-h4 text-amitel-ink transition-colors duration-300 group-hover:text-white">{item}</p>
              </div>
              <span aria-hidden="true" className="absolute right-5 top-5 font-display text-3xl font-semibold tracking-tight text-slate-200 transition-colors duration-300 group-hover:text-white/15 max-sm:hidden lg:right-7 lg:top-6 lg:text-4xl">{number(index)}</span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-amitel-red transition-transform duration-500 group-hover:scale-x-100" />
            </Reveal>
          </li>;
        })}
      </ul>
    </Container>
  </section>;
}

/** "Why Choose Amitel": a bento on the ink band; the photo carries the first point, the other six sit beside it. */
function SolWhy({ data, icons }: { data: Why; icons: LucideIcon[] }) {
  const [first, ...rest] = data.items;
  const FirstIcon = icons[0];
  return <section aria-label={data.title} className="section-gap relative isolate overflow-hidden bg-amitel-ink text-white">
    <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px]" />
    <div aria-hidden="true" className="absolute -right-40 -top-40 -z-10 size-[30rem] rounded-full bg-amitel-red/20 blur-3xl" />
    <Container>
      <SectionHeader title={data.title} accent={data.accent} light centered oneLine />
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-12 lg:grid-cols-4 lg:grid-rows-3">
        <li className="sm:col-span-2 lg:row-span-3">
          <Reveal className="h-full">
            <div className="relative flex h-full min-h-[16rem] flex-col justify-end overflow-hidden rounded-2xl border border-white/10 p-6 sm:p-8">
              <Image src={data.image} alt={data.alt} fill sizes="(max-width: 1023px) 90vw, 45vw" className="-z-10 object-cover" />
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-amitel-ink via-amitel-ink/45 to-transparent" />
              <span className="flex size-14 items-center justify-center rounded-2xl bg-amitel-red"><FirstIcon size={26} aria-hidden="true" /></span>
              <p className="t-h3 mt-5">{first}</p>
              <span aria-hidden="true" className="absolute right-6 top-6 font-display text-sm font-semibold text-white/60">01</span>
            </div>
          </Reveal>
        </li>
        {rest.map((item, index) => {
          const Icon = icons[index + 1];
          return <li key={item}>
            <Reveal delay={(index % 2) * 0.06} className="h-full">
              <div className="group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[.04] p-5 transition duration-300 hover:-translate-y-1 hover:border-amitel-red/70 hover:bg-white/[.08] lg:flex-col lg:items-start lg:justify-between lg:gap-6 lg:p-6">
                <div className="flex shrink-0 items-start justify-between lg:w-full">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-[#ff6b71] transition-colors duration-300 group-hover:bg-amitel-red group-hover:text-white"><Icon size={20} aria-hidden="true" /></span>
                  <span aria-hidden="true" className="hidden font-display text-sm font-semibold text-white/35 lg:block">{number(index + 1)}</span>
                </div>
                <p className="t-h4">{item}</p>
              </div>
            </Reveal>
          </li>;
        })}
      </ul>
    </Container>
  </section>;
}

/* ---------- Office Network Solutions ---------- */

const networkGetIcons = [PencilRuler, Cable, Network, Router, ShieldCheck, Server, MonitorCheck, Wrench, TrendingUp];
const networkWhyIcons = [PencilRuler, Layers, Workflow, LockKeyhole, TrendingUp, Headset, Contact];

export function NetworkHero() {
  return <ServiceHero page={networkPage} photoClass="object-[45%_25%]" />;
}
export function NetworkWhat() { return <SolWhat data={networkWhat} />; }
export function NetworkGet() { return <SolGet data={networkGet} icons={networkGetIcons} />; }
export function NetworkWhy() { return <SolWhy data={networkWhy} icons={networkWhyIcons} />; }

/* ---------- Security Solutions ---------- */

const securityGetIcons = [BrickWall, Waypoints, ShieldAlert, Bug, Filter, AppWindow, GlobeLock, Radar, Activity];
const securityWhyIcons = [ShieldPlus, ScanSearch, Eye, LayoutDashboard, LockKeyhole, GlobeLock, PiggyBank];
const layerIcons = [Network, AppWindow, MonitorSmartphone, Building2];

export function SecurityHero() {
  return <ServiceHero page={securityPage} photoClass="object-[52%_15%]" />;
}
export function SecurityWhat() { return <SolWhat data={securityWhat} />; }
export function SecurityGet() { return <SolGet data={securityGet} icons={securityGetIcons} />; }
export function SecurityWhy() { return <SolWhy data={securityWhy} icons={securityWhyIcons} />; }

/** "Complete Business Security": four rings of protection around one shield; each card lights its ring. */
export function SecurityLayers() {
  const [active, setActive] = useState(0);
  const items = securityLayers.items;
  return <section aria-label={securityLayers.title} className="section-gap bg-white">
    <Container>
      <h2 className="t-h2 text-center text-amitel-ink"><AccentTitle title={securityLayers.title} accent={securityLayers.accent} /></h2>
      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-14">
        {/* The rings: the outermost is the first layer, the shield sits in the middle */}
        <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[22rem] lg:col-span-5 lg:max-w-[26rem]">
          {items.map((item, index) => {
            const inset = `${index * 10}%`;
            const on = index === active;
            return <span key={item.title} style={{ inset }} className={cn("absolute rounded-full border-2 transition-all duration-500", on ? "border-amitel-red bg-amitel-red/[.06] shadow-[0_0_0_6px_rgba(229,25,36,.08)]" : "border-slate-200 bg-transparent")}>
              <span className={cn("absolute left-1/2 top-0 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-display text-xs font-semibold transition-colors duration-500", on ? "bg-amitel-red text-white" : "bg-white text-slate-400 ring-2 ring-slate-200")}>{number(index)}</span>
            </span>;
          })}
          <span className="absolute inset-[38%] flex items-center justify-center rounded-full bg-amitel-ink text-white shadow-xl shadow-amitel-red/20"><ShieldCheck className="size-1/2" strokeWidth={1.6} /><Check className="absolute size-1/4 text-[#ff6b71]" strokeWidth={3} /></span>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {items.map((item, index) => {
            const Icon = layerIcons[index];
            const on = index === active;
            return <li key={item.title}>
              <button type="button" onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)} aria-pressed={on}
                className={cn("flex h-full w-full flex-col gap-5 rounded-2xl border p-6 text-left transition duration-300 sm:p-7", on ? "border-amitel-red bg-amitel-ink text-white shadow-xl shadow-slate-900/15" : "border-slate-200 bg-amitel-bg text-amitel-ink hover:border-amitel-red/50")}>
                <span className="flex w-full items-center justify-between">
                  <span className={cn("flex size-12 items-center justify-center rounded-xl transition-colors duration-300", on ? "bg-amitel-red text-white" : "bg-amitel-red/10 text-amitel-red")}><Icon size={22} aria-hidden="true" /></span>
                  <span aria-hidden="true" className={cn("font-display text-sm font-semibold", on ? "text-white/50" : "text-slate-400")}>{number(index)}</span>
                </span>
                <span>
                  <span className="t-h4 block">{item.title}</span>
                  <span className={cn("t-body mt-2 block", on ? "text-slate-300" : "text-slate-600")}>{item.text}</span>
                </span>
              </button>
            </li>;
          })}
        </ol>
      </div>
    </Container>
  </section>;
}
