import type { Metadata } from "next";
import { pageMetadata, seo } from "@/data/seo";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SitemapBody, SitemapHero } from "@/components/legal/SitemapSections";
import { routes } from "@/lib/routes";

export const metadata: Metadata = pageMetadata(seo.sitemap, routes.sitemap);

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
