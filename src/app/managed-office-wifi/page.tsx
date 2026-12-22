import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { Commitment } from "@/components/home/ClientSections";
import { WifiHero, WifiWhat, WifiBenefits, WifiServices, WifiWhy } from "@/components/services/WifiSections";
import { ServiceVariantSwitch } from "@/components/services/ServiceV2";
import { wifiPage } from "@/data/services";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Managed Office Wi-Fi in Delhi NCR | Amitel",
  description: wifiPage.text,
  alternates: { canonical: routes.wifi },
};

/** In the order of the client brief; the counting numbers of the home page sit above the enquiry form. */
export default function ManagedOfficeWifiPage() {
  return <>
    <Header />
    <main id="main">
      <WifiHero />
      <WifiWhat />
      <WifiBenefits />
      <WifiServices />
      <WifiWhy />
      <Commitment />
      <FeasibilityForm product={wifiPage.product} />
    </main>
    <Footer variant="v1" />
    <ServiceVariantSwitch current="v1" page="wifi" />
  </>;
}
