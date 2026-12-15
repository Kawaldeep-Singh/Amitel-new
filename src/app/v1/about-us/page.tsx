import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VariantSwitch } from "@/components/layout/VariantSwitch";
import { AboutExpertise, AboutHero, AboutPurpose, AboutWhy } from "@/components/about/AboutV1";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { aboutHero } from "@/data/about";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "About Us | Amitel · Design V1",
  description: aboutHero.text,
  alternates: { canonical: routes.about },
  /* Design comparison page: out of search results, like /v1. */
  robots: { index: false, follow: true },
};

/** About page, design V1 (dark, fiber-led). The V2 design lives at /about-us. */
export default function AboutV1Page() {
  return <>
    <Header />
    <main id="main">
      <AboutHero />
      <AboutExpertise />
      <AboutPurpose />
      <AboutWhy />
      <FeasibilityForm />
    </main>
    <Footer variant="v1" />
    <VariantSwitch current="v1" page="about" />
  </>;
}
