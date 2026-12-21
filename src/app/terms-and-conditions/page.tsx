import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LegalBody, LegalHero } from "@/components/legal/LegalSections";
import { termsContact, termsPage, termsSections } from "@/data/legal";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: `${termsPage.label} | Amitel`,
  description: termsPage.text,
  alternates: { canonical: routes.terms },
};

export default function TermsPage() {
  return <>
    <Header />
    <main id="main">
      <LegalHero page={termsPage} />
      <LegalBody page={termsPage} sections={termsSections} cta={termsContact} />
    </main>
    <Footer variant="v1" />
  </>;
}
