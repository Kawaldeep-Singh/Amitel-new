import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSkyline } from "@/components/home/HeroSkyline";
import { ClientLogos, Commitment, Faq } from "@/components/home/ClientSections";
import { IndustriesHub } from "@/components/home/IndustriesHub";
import { Solutions } from "@/components/home/Solutions";
import { WhyBento } from "@/components/home/WhyBento";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { VariantSwitch } from "@/components/layout/VariantSwitch";
import { siteCopy } from "@/data/home";

export const metadata: Metadata = {
  title: `${siteCopy.title} · Design V1`,
  description: siteCopy.description,
  /* Earlier design, kept for comparison only: out of search results. */
  robots: { index: false, follow: true },
};

/** Design V1: the first design, with only the client-supplied copy, in the order of the client brief. */
export default function HomeV1Page() {
  return <>
    <Header />
    <main id="main">
      <HeroSkyline />
      <Commitment />
      <Solutions />
      <IndustriesHub />
      <ClientLogos />
      <WhyBento />
      <Faq />
      <FeasibilityForm />
    </main>
    <Footer variant="v1" />
    {/* Design switcher: V1 (this page) / V2 (home). */}
    <VariantSwitch current="v1" />
  </>;
}
