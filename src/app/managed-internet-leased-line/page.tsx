import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { ManagedBenefits, ManagedFeatures, ManagedGuestWifi, ManagedHero } from "@/components/services/ManagedSections";
import { managedPage } from "@/data/services";
import { ServiceVariantSwitch } from "@/components/services/ServiceV2";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Managed Internet Leased Line in Delhi NCR | Amitel",
  description: managedPage.text,
  alternates: { canonical: routes.managedIll },
};

export default function ManagedInternetLeasedLinePage() {
  return <>
    <Header />
    <main id="main">
      <ManagedHero />
      <ManagedBenefits />
      <ManagedFeatures />
      <ManagedGuestWifi />
      <FeasibilityForm product={managedPage.title} />
    </main>
    <Footer variant="v1" />
    <ServiceVariantSwitch current="v1" page="managedIll" />
  </>;
}
