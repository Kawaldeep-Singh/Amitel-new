import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { routes } from "@/lib/routes";

/** Short dark hero of the utility pages (Terms, Sitemap): breadcrumb, title, one line of text. */
export function PageHero({ page, children }: { page: { label: string; title: string; accent: string; text?: string; image: string }; children?: ReactNode }) {
  return <section className="hero-sky relative isolate overflow-hidden bg-amitel-ink text-white">
    <div aria-hidden="true" className="absolute inset-0 -z-20">
      <Image src={page.image} alt="" fill preload sizes="100vw" className="object-cover object-center opacity-70" />
    </div>
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-amitel-ink/70 lg:hidden" />
    <div aria-hidden="true" className="hero-sky-tint absolute inset-0 -z-10" />
    <div aria-hidden="true" className="hero-sky-lines absolute inset-0 -z-10" />

    <Container className="pb-12 pt-10 sm:pt-14 lg:pb-16 lg:pt-16">
      <nav aria-label="Breadcrumb" className="svc-fade">
        <ol className="flex items-center gap-2 text-sm text-white/60">
          <li><Link href={routes.home} className="transition-colors hover:text-white">Home</Link></li>
          <li aria-hidden="true"><ChevronRight size={14} /></li>
          <li aria-current="page" className="text-white">{page.label}</li>
        </ol>
      </nav>
      <h1 className="t-title svc-fade mt-6"><AccentTitle title={page.title} accent={page.accent} light /></h1>
      {page.text && <p className="t-lead svc-fade mt-4 max-w-xl text-white/75">{page.text}</p>}
      {children}
    </Container>
  </section>;
}
