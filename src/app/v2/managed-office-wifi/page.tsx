import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { CommitmentV2, WifiHeroV2, WifiWhatV2, WifiBenefitsV2, WifiServicesV2, WifiWhyV2, ServiceVariantSwitch } from "@/components/services/ServiceV2";
import { wifiPage } from "@/data/services";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Managed Office Wi-Fi in Delhi NCR | Amitel · Design V2",
  description: wifiPage.text,
  alternates: { canonical: routes.wifi },
  /* Second design of the same page, for comparison only: out of search results. */
  robots: { index: false, follow: true },
};

/** In the order of the client brief; the counting numbers of the home page sit above the enquiry form. */
export default function ManagedOfficeWifiV2Page() {
  return <>
    <Header />
    <main id="main">
      <WifiHeroV2 />
      <WifiWhatV2 />
      <WifiBenefitsV2 />
      <WifiServicesV2 />
      <WifiWhyV2 />
      <CommitmentV2 />
      <FeasibilityForm product={wifiPage.product} />
    </main>
    <Footer variant="v1" />
    <ServiceVariantSwitch current="v2" page="wifi" />
  </>;
}
