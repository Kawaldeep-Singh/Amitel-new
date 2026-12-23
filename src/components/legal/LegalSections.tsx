import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, CalendarDays, ChevronRight, Mail, Phone } from "lucide-react";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { contact } from "@/data/home";
import type { LegalContact, LegalPage, LegalSection } from "@/data/legal";
import { routes } from "@/lib/routes";

const num = (index: number) => String(index + 1).padStart(2, "0");

/** Centred dark hero; the contents grid sits half over its bottom edge. */
export function LegalHero({ page }: { page: LegalPage }) {
  return <section className="hero-sky relative isolate overflow-hidden bg-amitel-ink text-white">
    <div aria-hidden="true" className="absolute inset-0 -z-20">
      <Image src={page.image} alt="" fill preload sizes="100vw" className="object-cover object-center opacity-40" />
    </div>
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_50%_0%,rgb(229_25_36/.28),transparent_70%),linear-gradient(180deg,rgb(7_13_24/.7),#070d18_92%)]" />

    <Container className="pb-32 pt-10 text-center sm:pt-14 lg:pb-40 lg:pt-16">
      <nav aria-label="Breadcrumb" className="svc-fade">
        <ol className="flex items-center justify-center gap-2 text-sm text-white/60">
          <li><Link href={routes.home} className="transition-colors hover:text-white">Home</Link></li>
          <li aria-hidden="true"><ChevronRight size={14} /></li>
          <li aria-current="page" className="text-white">{page.label}</li>
        </ol>
      </nav>
      <h1 className="t-title svc-fade mt-6"><AccentTitle title={page.title} accent={page.accent} light /></h1>
      <p className="t-lead svc-fade mx-auto mt-4 max-w-xl text-white/75">{page.text}</p>
      <p className="svc-fade mt-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[.06] py-2 pl-3 pr-4 text-sm text-white/80">
        <CalendarDays size={16} aria-hidden="true" className="text-[#ff6b71]" />
        {page.updatedLabel}: <span className="font-semibold text-white">{page.updated}</span>
      </p>
    </Container>
  </section>;
}

/** Contents as a grid of numbered tiles, then one ruled row per term: big outlined number and title on the left, text on the right. */
export function LegalBody({ page, sections, cta }: { page: LegalPage; sections: LegalSection[]; cta: LegalContact }) {
  return <section className="bg-white pb-16 lg:pb-24">
    <Container>
      <nav aria-label={page.tocTitle} className="relative z-10 -mt-20 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_30px_70px_-35px_rgba(7,13,24,.45)] sm:p-6 lg:-mt-24">
        <h2 className="t-label px-2 text-amitel-red max-lg:text-center">{page.tocTitle}</h2>
        <ol className="mt-3 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
          {sections.map(({ id, title }, index) => <li key={id} className="min-w-0">
            <a href={`#${id}`} className="group flex h-full items-center gap-3 rounded-xl bg-amitel-bg px-3.5 py-3 text-sm font-medium leading-snug text-slate-700 transition-colors hover:bg-amitel-ink hover:text-white">
              <span className="font-display text-xs font-bold tabular-nums text-amitel-red group-hover:text-[#ff6b71]">{num(index)}</span>
              <span className="min-w-0 flex-1">{title}</span>
              <ArrowDown size={14} aria-hidden="true" className="shrink-0 text-slate-400 transition group-hover:translate-y-0.5 group-hover:text-white" />
            </a>
          </li>)}
        </ol>
      </nav>

      <div className="mt-6 lg:mt-10">
        {sections.map(({ id, title, paragraphs, points }, index) => <article key={id} id={id} className="group grid scroll-mt-28 gap-4 border-b border-slate-200 py-9 lg:grid-cols-12 lg:gap-10 lg:py-12">
          <div className="max-lg:text-center lg:col-span-5">
            <p aria-hidden="true" className="font-display text-6xl font-bold leading-none tracking-[-.04em] text-transparent transition-colors duration-500 [-webkit-text-stroke:1.5px_#cbd5e1] group-hover:text-amitel-red group-hover:[-webkit-text-stroke:1.5px_#e51924] lg:text-7xl">{num(index)}</p>
            <h2 className="t-h3 mt-4 max-w-[14em] max-lg:mx-auto">{title}</h2>
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            {paragraphs?.map((paragraph) => <p key={paragraph} className="t-body mb-4 text-slate-600 last:mb-0">{paragraph}</p>)}
            {points && <ul className={`grid gap-2.5 ${paragraphs ? "mt-5" : ""}`}>
              {points.map((point) => <li key={point} className="t-body rounded-xl border-l-2 border-amitel-red bg-amitel-bg px-4 py-3 text-slate-700">{point}</li>)}
            </ul>}
          </div>
        </article>)}
      </div>

      <Reveal className="relative isolate mt-12 overflow-hidden rounded-3xl bg-amitel-red-dark p-7 text-center text-white sm:p-12 lg:mt-16">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_120%_at_50%_0%,rgb(255_255_255/.16),transparent_60%)]" />
        <h2 className="t-h2">{cta.title}</h2>
        <p className="t-lead mt-3 text-white/85">{cta.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={contact.phoneHref} className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-sm font-semibold text-amitel-ink transition-colors hover:bg-amitel-ink hover:text-white focus-visible:outline-white">
            <Phone size={16} aria-hidden="true" /><span className="sr-only">{cta.call}: </span>{contact.phoneDisplay}
          </a>
          <a href={`mailto:${contact.email}`} className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-white/40 px-6 text-sm font-semibold transition-colors hover:bg-white hover:text-amitel-ink focus-visible:outline-white">
            <Mail size={16} aria-hidden="true" /><span className="sr-only">{cta.email}: </span>{contact.email}<ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </Reveal>
    </Container>
  </section>;
}
