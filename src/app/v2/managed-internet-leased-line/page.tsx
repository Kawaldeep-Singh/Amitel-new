import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { ManagedBenefitsV2, ManagedFeaturesV2, ManagedGuestV2, ManagedHeroV2, ServiceVariantSwitch } from "@/components/services/ServiceV2";
import { managedPage } from "@/data/services";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Managed Internet Leased Line in Delhi NCR | Amitel · Design V2",
  description: managedPage.text,
  alternates: { canonical: routes.managedIll },
  /* Second design of the same page, for comparison only: out of search results. */
  robots: { index: false, follow: true },
};

/** Managed Internet Leased Line, design V2: the copy of the V1 page in a different layout. */
export default function ManagedInternetLeasedLineV2Page() {
  return <>
    <Header />
    <main id="main">
      <ManagedHeroV2 />
      <ManagedBenefitsV2 />
      <ManagedFeaturesV2 />
      <ManagedGuestV2 />
      <FeasibilityForm product={managedPage.title} />
    </main>
    <Footer variant="v1" />
    <ServiceVariantSwitch current="v2" page="managedIll" />
  </>;
}
