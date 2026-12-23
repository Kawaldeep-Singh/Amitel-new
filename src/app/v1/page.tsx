import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSkyline } from "@/components/home/HeroSkyline";
import { Commitment, Faq } from "@/components/home/ClientSections";
import { IndustriesHub } from "@/components/home/IndustriesHub";
import { Solutions } from "@/components/home/Solutions";
import { WhyBento } from "@/components/home/WhyBento";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { VariantSwitch } from "@/components/layout/VariantSwitch";
// import { V2Clients } from "@/components/v2/V2Client"; // "Our Clients That Trust Us!" section hidden for now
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
      {/* Each section below the hero wakes up on its own, so the browser is never busy with all of them at once. */}
      <Suspense><Commitment /></Suspense>
      <Suspense><Solutions /></Suspense>
      <Suspense><IndustriesHub /></Suspense>
      <Suspense><WhyBento /></Suspense>
      {/* Same clients section as on the About page. */}
      {/* <div className="t-scope [--font-v2-sans:var(--font-display)]"><V2Clients index="05" /></div> */}
      <Suspense><Faq /></Suspense>
      <Suspense><FeasibilityForm /></Suspense>
    </main>
    <Suspense><Footer variant="v1" /></Suspense>
    {/* Design switcher: V1 (this page) / V2 (src/app/v2/page.tsx). */}
    <VariantSwitch current="v1" />
  </>;
}
