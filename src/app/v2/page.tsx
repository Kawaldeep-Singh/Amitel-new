import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroFiber } from "@/components/home/HeroFiber";
import { Commitment, Faq } from "@/components/home/ClientSections";
import { IndustriesHub } from "@/components/home/IndustriesHub";
import { Solutions } from "@/components/home/Solutions";
import { WhyBento } from "@/components/home/WhyBento";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { VariantSwitch } from "@/components/layout/VariantSwitch";
// import { V2Clients } from "@/components/v2/V2Client"; // "Our Clients That Trust Us!" section hidden for now
import { siteCopy } from "@/data/home";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: `${siteCopy.title} · Design V2`,
  description: siteCopy.description,
  alternates: { canonical: routes.home },
  /* Second design of the home page, for comparison only: out of search results. */
  robots: { index: false, follow: true },
};

/** Home page with the V2 hero. Every section below the hero is the same as in V1 (src/app/v1/page.tsx). */
export default function HomeV2Page() {
  return <>
    <Header />
    <main id="main">
      <HeroFiber />
      <Commitment />
      <Solutions />
      <IndustriesHub />
      <WhyBento />
      {/* Same clients section as on the About page. */}
      {/* <div className="t-scope [--font-v2-sans:var(--font-display)]"><V2Clients index="05" /></div> */}
      <Faq />
      <FeasibilityForm />
    </main>
    <Footer variant="v1" />
    <VariantSwitch current="v2" />
  </>;
}
