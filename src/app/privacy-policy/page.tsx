import type { Metadata } from "next";
import { pageMetadata, seo } from "@/data/seo";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LegalBody, LegalHero } from "@/components/legal/LegalSections";
import { privacyContact, privacyPage, privacySections } from "@/data/legal";
import { routes } from "@/lib/routes";

export const metadata: Metadata = pageMetadata(seo.privacy, routes.privacy);

export default function PrivacyPage() {
  return <>
    <Header />
    <main id="main">
      <LegalHero page={privacyPage} />
      <LegalBody page={privacyPage} sections={privacySections} cta={privacyContact} />
    </main>
    <Footer variant="v1" />
  </>;
}
