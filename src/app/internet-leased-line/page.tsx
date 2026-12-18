import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { Commitment } from "@/components/home/ClientSections";
import { IllHero, IllPlans, IllReasons, IllWhat, IllWhy } from "@/components/services/IllSections";
import { illPage } from "@/data/services";
import { ServiceVariantSwitch } from "@/components/services/ServiceV2";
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
      <IllWhat />
      <IllReasons />
      <IllPlans />
      <IllWhy />
      {/* The counting numbers of the home page. */}
      <Commitment />
      <FeasibilityForm product={illPage.label} />
    </main>
    <Footer variant="v1" />
    <ServiceVariantSwitch current="v1" page="ill" />
  </>;
}
