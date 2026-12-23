import type { Metadata } from "next";
import { pageMetadata, seo } from "@/data/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { Commitment } from "@/components/home/ClientSections";
import { IndustriesHub } from "@/components/home/IndustriesHub";
import { NetworkGet, NetworkHero, NetworkWhat, NetworkWhy } from "@/components/services/SolutionSections";
import { networkPage } from "@/data/services";
import { routes } from "@/lib/routes";

export const metadata: Metadata = pageMetadata(seo.network, routes.network);

/** In the order of the client brief: final CTA, counter, then the industries we serve. */
export default function OfficeNetworkSolutionPage() {
  return <>
    <Header />
    <main id="main">
      <NetworkHero />
      <NetworkWhat />
      <NetworkGet />
      <NetworkWhy />
      <FeasibilityForm product={networkPage.product} />
      <Commitment />
      <IndustriesHub />
    </main>
    <Footer variant="v1" />
  </>;
}
