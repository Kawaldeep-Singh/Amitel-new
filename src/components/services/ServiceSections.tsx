"use client";

import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

/* Sections shared by the V1 design of the Managed Leased Line and Managed Office Wi-Fi pages. Copy lives in src/data/services.ts. */

const number = (index: number) => String(index + 1).padStart(2, "0");

type What = { title: string; accent: string; lead?: string; paragraphs: string[]; image: string; alt: string };

/** The definition, word for word from the brief, beside a photo. flip: photo on the left. */
export function SvcWhat({ data, flip = false }: { data: What; flip?: boolean }) {
  return <section aria-label={data.title} className="section-gap bg-white">
    <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
      <div className={cn("lg:col-span-6", flip && "lg:order-2")}>
        <SectionHeader title={data.title} accent={data.accent} />
        {data.lead && <p className="t-h4 mt-6 text-amitel-ink max-lg:text-center lg:border-l-[3px] lg:border-amitel-red lg:pl-4">{data.lead}</p>}
        {data.paragraphs.map((paragraph) => <p key={paragraph} className="t-body mt-5 text-slate-600">{paragraph}</p>)}
      </div>
      <Reveal className="lg:col-span-6">
        <div className="relative">
          <span aria-hidden="true" className={cn("absolute -bottom-4 hidden h-2/3 w-2/3 rounded-3xl bg-amitel-red/10 lg:block", flip ? "-left-4" : "-right-4")} />
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-amitel-ink"><Image src={data.image} alt={data.alt} fill sizes="(max-width: 1023px) 90vw, 45vw" className="object-cover" /></div>
        </div>
      </Reveal>
    </Container>
  </section>;
}

type Tiles = { title: string; accent: string; subtitle?: string; text?: string; label?: string; items: string[] };

/** A list of the brief as icon tiles, five to a row. dark: on the ink band. */
export function SvcTiles({ data, icons, dark = false }: { data: Tiles; icons: LucideIcon[]; dark?: boolean }) {
  return <section aria-label={data.title} className={cn("section-gap", dark ? "bg-amitel-ink text-white" : "bg-amitel-bg")}>
    <Container>
      {/* One line on large screens */}
      <h2 className={cn("t-h2 text-center lg:whitespace-nowrap", dark ? "text-white" : "text-amitel-ink")}><AccentTitle title={data.title} accent={data.accent} light={dark} /></h2>
      {data.subtitle && <p className={cn("t-h3 mt-6 text-center", dark ? "text-white" : "text-amitel-ink")}>{data.subtitle}</p>}
      {data.text && <p className={cn("t-lead mx-auto mt-3 max-w-3xl text-center", dark ? "text-slate-300" : "text-slate-600")}>{data.text}</p>}
      {data.label && <h3 className={cn("t-label mt-12 flex items-center gap-4 uppercase tracking-[.14em]", dark ? "text-[#ff6b71]" : "text-amitel-red")}>
        <span aria-hidden="true" className={cn("h-px flex-1", dark ? "bg-white/15" : "bg-slate-300")} />{data.label}<span aria-hidden="true" className={cn("h-px flex-1", dark ? "bg-white/15" : "bg-slate-300")} />
      </h3>}
      <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5", data.label ? "mt-8" : "mt-10")}>
        {data.items.map((item, index) => {
          const Icon = icons[index];
          return <li key={item}>
            <Reveal delay={(index % 5) * 0.05} className="h-full">
              <div className={cn("group flex h-full flex-col gap-6 rounded-2xl border p-4 transition duration-300 hover:-translate-y-1 sm:p-5", dark ? "border-white/12 bg-white/[.05] hover:border-amitel-red/70 hover:bg-white/[.08]" : "border-slate-200 bg-white hover:border-amitel-red hover:shadow-xl hover:shadow-slate-900/10")}>
                <div className="flex items-start justify-between">
                  <span className={cn("flex size-12 items-center justify-center rounded-xl transition-colors duration-300", dark ? "bg-amitel-red text-white" : "bg-amitel-red/10 text-amitel-red group-hover:bg-amitel-red group-hover:text-white")}><Icon size={22} aria-hidden="true" /></span>
                  <span aria-hidden="true" className={cn("font-display text-sm font-semibold", dark ? "text-white/40" : "text-slate-400")}>{number(index)}</span>
                </div>
                <p className={cn("t-h4 mt-auto", dark ? "text-white" : "text-amitel-ink")}>{item}</p>
              </div>
            </Reveal>
          </li>;
        })}
      </ul>
    </Container>
  </section>;
}

type List = { title: string; accent: string; items: string[] };

/**
 * The definition, word for word from the brief, centred without a photo: the lead line in a highlight
 * pill, then the paragraphs as a pair of cards, the first light and the second dark, each with its icon.
 */
export function SvcWhatCentered({ data, icons, leadIcon: LeadIcon }: { data: { title: string; accent: string; lead?: string; paragraphs: readonly string[] }; icons: LucideIcon[]; leadIcon?: LucideIcon }) {
  return <section aria-label={data.title} className="section-gap relative overflow-hidden bg-white">
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-2/3 bg-[radial-gradient(ellipse_55%_60%_at_50%_0%,rgba(229,25,36,.08),transparent_70%)]" />
    <Container className="relative">
      <SectionHeader centered title={data.title} accent={data.accent} />
      {data.lead && <Reveal className="mt-7 flex justify-center">
        <p className="t-h4 inline-flex max-w-4xl items-center gap-3.5 rounded-2xl border border-red-100 bg-red-50/80 px-4 py-3.5 text-left text-amitel-ink sm:px-5 xl:max-w-none xl:whitespace-nowrap xl:rounded-full xl:py-3 xl:pl-3 xl:pr-7">
          {LeadIcon && <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amitel-red text-white shadow-[0_8px_18px_-6px_rgba(229,25,36,.7)]"><LeadIcon size={18} /></span>}
          {data.lead}
        </p>
      </Reveal>}

      <div className={cn("mx-auto grid max-w-6xl gap-4 sm:gap-5 lg:grid-cols-2", data.lead ? "mt-8 lg:mt-10" : "mt-9 lg:mt-11")}>
        {data.paragraphs.map((paragraph, index) => {
          const Icon = icons[index % icons.length];
          const dark = index % 2 === 1;
          return <Reveal key={paragraph} delay={index * 0.08} className="h-full">
            <div className={cn("group relative isolate h-full overflow-hidden rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 sm:p-9", dark ? "border-amitel-ink bg-amitel-ink text-white shadow-[0_30px_70px_-45px_rgba(5,11,20,.9)]" : "border-slate-200/80 bg-amitel-bg shadow-[0_30px_70px_-55px_rgba(5,11,20,.5)] hover:border-red-200")}>
              {dark && <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_70%_at_100%_0%,rgb(229_25_36/.32),transparent_70%)]" />}
              {dark && <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:40px_40px]" />}
              <Icon aria-hidden="true" strokeWidth={1.25} className={cn("pointer-events-none absolute -bottom-8 -right-6 -z-10 size-44 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105", dark ? "text-white/[.06]" : "text-amitel-red/[.07]")} />
              <span className={cn("flex size-14 items-center justify-center rounded-2xl", dark ? "bg-amitel-red text-white shadow-[0_12px_26px_-10px_rgba(229,25,36,.8)]" : "bg-white text-amitel-red shadow-sm ring-1 ring-slate-200/80")}><Icon size={26} aria-hidden="true" /></span>
              <span aria-hidden="true" className={cn("mt-6 block h-[3px] w-10 rounded-full transition-all duration-300 group-hover:w-16", dark ? "bg-white/30 group-hover:bg-amitel-red" : "bg-amitel-red")} />
              <p className={cn("t-body mt-5", dark ? "text-slate-200" : "text-slate-600")}>{paragraph}</p>
            </div>
          </Reveal>;
        })}
      </div>
    </Container>
  </section>;
}

/** The reasons of the brief, titles only, as numbered cards under a centred title: one column on phones, two on tablets, five on desktop. */
export function SvcWhyGrid({ data }: { data: List }) {
  return <section aria-label={data.title} className="section-gap bg-amitel-bg">
    <Container>
      <SectionHeader centered oneLine title={data.title} accent={data.accent} />
      <ol className="mt-9 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-12 xl:grid-cols-5">
        {data.items.map((item, index) => <li key={item} className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 sm:p-5 transition duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:shadow-[0_18px_40px_-24px_rgba(229,25,36,.35)] xl:flex-col xl:items-start xl:gap-0 xl:p-6">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-amitel-red transition-transform duration-300 group-hover:scale-x-100" />
          <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amitel-red/10 font-display text-sm font-semibold text-amitel-red-dark transition-colors duration-300 group-hover:bg-amitel-red group-hover:text-white">{number(index)}</span>
          <span className="t-h4 text-amitel-ink xl:mt-5">{item}</span>
        </li>)}
      </ol>
    </Container>
  </section>;
}
