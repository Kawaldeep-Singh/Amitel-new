import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { routes } from "@/lib/routes";

/** Short dark hero of the Sitemap and Blog pages, centred like the Terms and Privacy hero: breadcrumb, title, one line of text. */
export function PageHero({ page, children }: { page: { label: string; title: string; accent: string; text?: string; image: string }; children?: ReactNode }) {
  return <section className="hero-sky relative isolate overflow-hidden bg-amitel-ink text-white">
    <div aria-hidden="true" className="absolute inset-0 -z-20">
      <Image src={page.image} alt="" fill preload sizes="100vw" className="object-cover object-center opacity-40" />
    </div>
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_50%_0%,rgb(229_25_36/.28),transparent_70%),linear-gradient(180deg,rgb(7_13_24/.7),#070d18_92%)]" />

    <Container className="pb-14 pt-10 text-center sm:pt-14 lg:pb-20 lg:pt-16">
      <nav aria-label="Breadcrumb" className="svc-fade">
        <ol className="flex items-center justify-center gap-2 text-sm text-white/60">
          <li><Link href={routes.home} className="transition-colors hover:text-white">Home</Link></li>
          <li aria-hidden="true"><ChevronRight size={14} /></li>
          <li aria-current="page" className="text-white">{page.label}</li>
        </ol>
      </nav>
      <h1 className="t-title svc-fade mt-6"><AccentTitle title={page.title} accent={page.accent} light /></h1>
      {page.text && <p className="t-lead svc-fade mx-auto mt-4 max-w-xl text-white/75">{page.text}</p>}
      {children}
    </Container>
  </section>;
}
