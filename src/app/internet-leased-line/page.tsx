import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { IllAddOns, IllAdvantages, IllBenefits, IllHero, IllPlans } from "@/components/services/IllSections";
import { illPage } from "@/data/services";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Internet Leased Line Provider in Delhi NCR | Amitel",
  description: illPage.text,
  alternates: { canonical: routes.ill },
};

export default function InternetLeasedLinePage() {
  return <>
    <Header />
    <main id="main">
      <IllHero />
      <IllAdvantages />
      <IllBenefits />
      <IllPlans />
      <IllAddOns />
      <FeasibilityForm product={illPage.title} />
    </main>
    <Footer variant="v1" />
  </>;
}
