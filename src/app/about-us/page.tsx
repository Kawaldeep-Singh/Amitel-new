import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AboutHero, AboutPurpose, AboutStory } from "@/components/about/AboutSections";
import { Commitment } from "@/components/home/ClientSections";
import { Solutions } from "@/components/home/Solutions";
import { WhyBento } from "@/components/home/WhyBento";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { aboutExpertise, aboutHero } from "@/data/about";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "About Us | Amitel",
  description: aboutHero.text,
  alternates: { canonical: routes.about },
};

/** About page (dark, fiber-led), in the order of the client brief. */
export default function AboutPage() {
  return <>
    <Header />
    <main id="main">
      <AboutHero />
      <AboutStory />
      <Solutions heading={aboutExpertise} oneLine />
      <AboutPurpose />
      <Commitment />
      <WhyBento />
      {/* Same background as the section above, so that section's bottom gap is enough. */}
      <FeasibilityForm className="pt-0" />
    </main>
    <Footer />
  </>;
}
