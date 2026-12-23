import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/legal/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { sitemapGroups, sitemapPage } from "@/data/legal";

const num = (index: number) => String(index + 1).padStart(2, "0");

export function SitemapHero() {
  return <PageHero page={sitemapPage} />;
}

/** One row per group: its name on the left, its pages as cards on the right. */
export function SitemapBody() {
  return <section className="bg-amitel-bg section-gap">
    <Container>
      {sitemapGroups.map(({ title, links }, index) => <Reveal key={title} className="grid gap-6 border-t border-slate-200 py-9 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-10 lg:py-12">
        <div className="max-lg:text-center lg:col-span-4">
          <p aria-hidden="true" className="font-display text-sm font-bold tabular-nums text-amitel-red">{num(index)}</p>
          <h2 className="t-h3 mt-2">{title}</h2>
          <p className="t-small mt-2 text-slate-500">{links.length} {links.length === 1 ? sitemapPage.pagesLabel.one : sitemapPage.pagesLabel.many}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
          {links.map(({ label, href, image, description }) => <li key={href} className="min-w-0">
            <Link href={href} className="group flex h-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-amitel-red/50 hover:shadow-[0_18px_40px_-22px_rgba(229,25,36,.45)]">
              {image
                ? <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-slate-200"><Image src={image} alt="" fill sizes="56px" className="object-cover transition-transform duration-500 group-hover:scale-110" /></span>
                : <span aria-hidden="true" className="ml-1.5 size-2 shrink-0 rounded-full bg-amitel-red" />}
              <span className="min-w-0 flex-1">
                <span className="block font-display text-base font-semibold leading-snug tracking-[-.01em] text-amitel-ink">{label}</span>
                <span className="mt-0.5 line-clamp-2 text-[.8125rem] leading-snug text-slate-500">{description ?? href}</span>
              </span>
              <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-amitel-bg text-slate-500 transition-colors group-hover:bg-amitel-red group-hover:text-white"><ArrowUpRight size={16} /></span>
            </Link>
          </li>)}
        </ul>
      </Reveal>)}
    </Container>
  </section>;
}
