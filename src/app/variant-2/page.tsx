import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/variant2/HeroSection";
import { TrustStrip, Industries, Coverage, Testimonials, Insights, Faq, FinalCta } from "@/components/home/variant2/SupportingSections";
import { SolutionsDeck } from "@/components/home/variant2/SolutionsDeck";
import { AnatomySection } from "@/components/home/variant2/AnatomySection";
import { PlanPillars } from "@/components/home/variant2/PlanPillars";
import { SpeedDuel } from "@/components/home/SpeedDuel";
import { WhyBento } from "@/components/home/WhyBento";

export const metadata: Metadata = { title: "Amitel — Isometric Network Blueprint | Variant 2" };

export default function VariantTwoPage() {
  return <>
    <Header />
    <main id="main">
      <div className="bg-amitel-navy px-[5%] py-2 text-right text-xs font-semibold text-white"><span className="mr-3 text-white/65">Design comparison · Variant 2</span><Link href="/" className="underline underline-offset-2 hover:text-red-200">View original</Link></div>
      <HeroSection />
      <TrustStrip />
      <SolutionsDeck />
      <AnatomySection />
      <SpeedDuel />
      <WhyBento />
      <PlanPillars />
      <Industries />
      <Coverage />
      <Testimonials />
      <Insights />
      <Faq />
      <FinalCta />
    </main>
    <Footer />
  </>;
}
