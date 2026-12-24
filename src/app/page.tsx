import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSkyline } from "@/components/home/HeroSkyline";
import { Commitment, Faq } from "@/components/home/ClientSections";
import { IndustriesHub } from "@/components/home/IndustriesHub";
import { Solutions } from "@/components/home/Solutions";
import { WhyBento } from "@/components/home/WhyBento";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";

/** Home page: only the client-supplied copy, in the order of the client brief. Title and description come from the root layout. */
export default function HomePage() {
  return <>
    <Header />
    <main id="main">
      <HeroSkyline />
      {/* Each section below the hero wakes up on its own, so the browser is never busy with all of them at once. */}
      <Suspense><Commitment /></Suspense>
      <Suspense><Solutions /></Suspense>
      <Suspense><IndustriesHub /></Suspense>
      <Suspense><WhyBento /></Suspense>
      <Suspense><Faq /></Suspense>
      <Suspense><FeasibilityForm /></Suspense>
    </main>
    <Suspense><Footer /></Suspense>
  </>;
}
