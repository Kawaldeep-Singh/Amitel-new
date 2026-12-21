import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SitemapBody, SitemapHero } from "@/components/legal/SitemapSections";
import { sitemapPage } from "@/data/legal";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: `${sitemapPage.label} | Amitel`,
  description: sitemapPage.text,
  alternates: { canonical: routes.sitemap },
};

export default function SitemapPage() {
  return <>
    <Header />
    <main id="main">
      <SitemapHero />
      <SitemapBody />
    </main>
    <Footer variant="v1" />
  </>;
}
