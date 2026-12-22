import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { CommitmentV2, ManagedHeroV2, ManagedWhatV2, ManagedBenefitsV2, ManagedWhyV2, ServiceVariantSwitch } from "@/components/services/ServiceV2";
import { managedPage } from "@/data/services";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Managed Internet Leased Line in Delhi NCR | Amitel · Design V2",
  description: managedPage.text,
  alternates: { canonical: routes.managedIll },
  /* Second design of the same page, for comparison only: out of search results. */
  robots: { index: false, follow: true },
};

/** In the order of the client brief; the counting numbers of the home page sit above the enquiry form. */
export default function ManagedInternetLeasedLineV2Page() {
  return <>
    <Header />
    <main id="main">
      <ManagedHeroV2 />
      <ManagedWhatV2 />
      <ManagedBenefitsV2 />
      <ManagedWhyV2 />
      <CommitmentV2 />
      <FeasibilityForm product={managedPage.product} />
    </main>
    <Footer variant="v1" />
    <ServiceVariantSwitch current="v2" page="managedIll" />
  </>;
}
