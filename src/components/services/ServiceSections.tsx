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

/** A numbered list on the ink band: the heading stays beside it, the rows fill two columns. */
export function SvcSteps({ data }: { data: List }) {
  return <section aria-label={data.title} className="section-gap bg-amitel-ink text-white">
    <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-4">
        <div className="max-lg:text-center lg:sticky lg:top-28">
          <span aria-hidden="true" className="mb-6 block h-1 w-16 rounded-full bg-amitel-red max-lg:mx-auto" />
          <h2 className="t-h2"><AccentTitle title={data.title} accent={data.accent} light /></h2>
        </div>
      </div>
      <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
        {data.items.map((item, index) => <li key={item}>
          <Reveal delay={(index % 2) * 0.06} className="h-full">
            <div className="group flex h-full items-center gap-4 rounded-2xl border border-white/12 bg-white/[.05] p-4 transition-colors duration-300 hover:border-amitel-red/70 hover:bg-white/[.08] sm:p-5">
              <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-amitel-red font-display text-sm font-semibold transition-colors duration-300 group-hover:bg-amitel-red">{number(index)}</span>
              <span className="t-h4">{item}</span>
            </div>
          </Reveal>
        </li>)}
      </ol>
    </Container>
  </section>;
}

type Why = List & { image: string; alt: string };

/** The points as a numbered list beside a photo that stays in view. */
export function SvcWhy({ data, columns = 2 }: { data: Why; columns?: 1 | 2 }) {
  return <section aria-label={data.title} className="section-gap bg-white">
    <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <SectionHeader title={data.title} accent={data.accent} />
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl bg-amitel-ink"><Image src={data.image} alt={data.alt} fill sizes="(max-width: 1023px) 90vw, 40vw" className="object-cover" /></div>
        </div>
      </div>
      <ol className={cn("self-start border-t border-slate-200 lg:col-span-7", columns === 2 && "sm:grid sm:grid-cols-2 sm:gap-x-10")}>
        {data.items.map((item, index) => <li key={item} className="group flex items-center gap-4 border-b border-slate-200 py-5">
          <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amitel-red/10 font-display text-sm font-semibold text-amitel-red transition-colors duration-300 group-hover:bg-amitel-red group-hover:text-white">{number(index)}</span>
          <span className="t-h4 text-amitel-ink">{item}</span>
        </li>)}
      </ol>
    </Container>
  </section>;
}
