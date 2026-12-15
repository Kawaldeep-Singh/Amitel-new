import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VariantSwitch } from "@/components/layout/VariantSwitch";
import { AboutExpertise, AboutHero, AboutPurpose, AboutStory, AboutWhy } from "@/components/about/AboutV2";
import { V2Contact } from "@/components/v2/V2Closing";
import { v2Sans, v2Serif } from "@/components/v2/fonts";
import { aboutHero } from "@/data/about";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "About Us | Amitel",
  description: aboutHero.text,
  alternates: { canonical: routes.about },
};

/** About page, design V2 (editorial light). The V1 design lives at /v1/about-us. */
export default function AboutPage() {
  return <div className={`v2 ${v2Sans.variable} ${v2Serif.variable}`}>
    <Header />
    <main id="main">
      <AboutHero />
      <AboutStory />
      <AboutExpertise />
      <AboutPurpose />
      <AboutWhy />
      <V2Contact index="05" clientOnly />
    </main>
    <Footer />
    <VariantSwitch current="v2" page="about" />
  </div>;
}
