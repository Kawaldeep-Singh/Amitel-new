import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { commonCopy, contact } from "@/data/home";
import { routeSlugs, routes } from "@/lib/routes";
import { v2Sans, v2Serif } from "@/components/v2/fonts";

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
    <div className={`v2 ${v2Sans.variable} ${v2Serif.variable}`}>
      <Header />
      <main id="main" className="flex min-h-[70vh] items-center bg-v2-paper text-v2-ink">
        <Container className="py-20">
          <p className="v2-t-label mb-5 text-amitel-red">Amitel · Delhi NCR</p>
          <h1 className="v2-display v2-t-hero max-w-4xl">{titleFromSlug(slug)}</h1>
          <p className="v2-t-lead mt-5 text-v2-ink/65">{commonCopy.comingSoon}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={routes.home} variant="dark"><ArrowLeft size={16} aria-hidden="true" />{commonCopy.backHome}</Button>
            <Button href={contact.phoneHref} variant="secondary"><ArrowUpRight size={16} aria-hidden="true" />{commonCopy.callUs}</Button>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
