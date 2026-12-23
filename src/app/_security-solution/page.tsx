import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { Commitment } from "@/components/home/ClientSections";
import { IndustriesHub } from "@/components/home/IndustriesHub";
import { SecurityGet, SecurityHero, SecurityLayers, SecurityWhat, SecurityWhy } from "@/components/services/SolutionSections";
import { securityPage } from "@/data/services";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Business Security Solutions in Delhi NCR | Amitel",
  description: securityPage.text,
  alternates: { canonical: routes.security },
};

/** In the order of the client brief: countdown, final CTA, then the industries we serve. */
export default function SecuritySolutionPage() {
  return <>
    <Header />
    <main id="main">
      <SecurityHero />
      <SecurityWhat />
      <SecurityGet />
      <SecurityWhy />
      <SecurityLayers />
      <Commitment />
      <FeasibilityForm product={securityPage.product} />
      <IndustriesHub />
    </main>
    <Footer variant="v1" />
  </>;
}
