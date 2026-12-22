import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { Commitment } from "@/components/home/ClientSections";
import { ManagedHero, ManagedWhat, ManagedBenefits, ManagedWhy } from "@/components/services/ManagedSections";
import { ServiceVariantSwitch } from "@/components/services/ServiceV2";
import { managedPage } from "@/data/services";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Managed Internet Leased Line in Delhi NCR | Amitel",
  description: managedPage.text,
  alternates: { canonical: routes.managedIll },
};

/** In the order of the client brief; the counting numbers of the home page sit above the enquiry form. */
export default function ManagedInternetLeasedLinePage() {
  return <>
    <Header />
    <main id="main">
      <ManagedHero />
      <ManagedWhat />
      <ManagedBenefits />
      <ManagedWhy />
      <Commitment />
      <FeasibilityForm product={managedPage.product} />
    </main>
    <Footer variant="v1" />
    <ServiceVariantSwitch current="v1" page="managedIll" />
  </>;
}
