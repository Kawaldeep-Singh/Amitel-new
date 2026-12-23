import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
// import { VariantSwitch } from "@/components/layout/VariantSwitch";
import { AboutHero, AboutPurpose, AboutStory } from "@/components/about/AboutV1";
import { Commitment } from "@/components/home/ClientSections";
import { Solutions } from "@/components/home/Solutions";
import { WhyBento } from "@/components/home/WhyBento";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
// import { V2Clients } from "@/components/v2/V2Client"; // "Our Clients That Trust Us!" section hidden for now
import { aboutExpertise, aboutHero } from "@/data/about";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "About Us | Amitel · Design V1",
  description: aboutHero.text,
  alternates: { canonical: routes.about },
  /* Design comparison page: out of search results, like /v1. */
  robots: { index: false, follow: true },
};

/** About page, design V1 (dark, fiber-led), in the order of the client brief. The V2 design lives at /about-us. */
export default function AboutV1Page() {
  return <>
    <Header />
    <main id="main">
      <AboutHero />
      <AboutStory />
      <Solutions heading={aboutExpertise} oneLine />
      <AboutPurpose />
      <Commitment />
      {/* The V2 clients section: same layout, set in this page's title font. */}
      {/* <div className="t-scope [--font-v2-sans:var(--font-display)]"><V2Clients index="05" /></div> */}
      <WhyBento />
      {/* Same background as the section above, so that section's bottom gap is enough. */}
      <FeasibilityForm className="pt-0" />
    </main>
    <Footer variant="v1" />
    {/* V2 hidden: no design switcher. */}
    {/* <VariantSwitch current="v1" page="about" /> */}
  </>;
}
