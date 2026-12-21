import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LegalBody, LegalHero } from "@/components/legal/LegalSections";
import { privacyContact, privacyPage, privacySections } from "@/data/legal";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: `${privacyPage.label} | Amitel`,
  description: privacyPage.text,
  alternates: { canonical: routes.privacy },
};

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
