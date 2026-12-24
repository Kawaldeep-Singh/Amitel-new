import type { Metadata } from "next";
import { pageMetadata, seo } from "@/data/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { Commitment } from "@/components/home/ClientSections";
import { ManagedHero, ManagedWhat, ManagedBenefits, ManagedWhy } from "@/components/services/ManagedSections";
import { managedPage } from "@/data/services";
import { routes } from "@/lib/routes";

export const metadata: Metadata = pageMetadata(seo.managedIll, routes.managedIll);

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
    <Footer />
  </>;
}
