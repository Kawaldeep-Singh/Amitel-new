import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { commonCopy, contact } from "@/data/home";
import { routeSlugs, routes } from "@/lib/routes";

export function generateStaticParams() { return routeSlugs.map((slug) => ({ slug })); }
export async function generateMetadata(): Promise<Metadata> {
  return { title: `${commonCopy.comingSoon} | Amitel`, robots: { index: false, follow: true } };
}

function titleFromSlug(slug: string) {
  return slug.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
}

export default async function ComingSoonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!routeSlugs.includes(slug)) notFound();
  return (
    <>
      <Header />
      <main id="main" className="flex min-h-screen items-center bg-amitel-bg pt-28">
        <Container className="py-20">
          <p className="mb-5 text-xs font-bold uppercase tracking-[.22em] text-amitel-red">Amitel · Delhi NCR</p>
          <h1 className="font-display max-w-4xl text-5xl font-semibold tracking-[-.05em] text-amitel-ink sm:text-7xl">{titleFromSlug(slug)}</h1>
          <p className="mt-5 text-xl text-slate-600">{commonCopy.comingSoon}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={routes.home} variant="dark"><ArrowLeft size={16} aria-hidden="true" />{commonCopy.backHome}</Button>
            <Button href={contact.phoneHref} variant="secondary"><ArrowUpRight size={16} aria-hidden="true" />{commonCopy.callUs}</Button>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
