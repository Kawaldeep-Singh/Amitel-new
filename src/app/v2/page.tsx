import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VariantSwitch } from "@/components/layout/VariantSwitch";
import { V2Hero } from "@/components/v2/V2Hero";
import { V2Manifesto, V2Ticker } from "@/components/v2/V2Story";
import { V2Solutions } from "@/components/v2/V2Solutions";
import { V2Compare } from "@/components/v2/V2Compare";
import { V2Process, V2Why } from "@/components/v2/V2Process";
import { V2Industries, V2Plans } from "@/components/v2/V2Choose";
import { V2Contact, V2Coverage, V2Faq } from "@/components/v2/V2Closing";
import { siteCopy } from "@/data/home";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-v2-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-v2-serif", display: "swap" });

export const metadata: Metadata = {
  title: `${siteCopy.title} · Design V2`,
  description: siteCopy.description,
  /* Design comparison page: keep it out of search results so it never competes with "/". */
  robots: { index: false, follow: true },
};

export default function HomeV2Page() {
  return <>
    <Header />
    <main id="main" className={`v2 ${sans.variable} ${serif.variable}`}>
      <V2Hero />
      <V2Ticker />
      <V2Manifesto />
      <V2Solutions />
      <V2Compare />
      <V2Process />
      <V2Why />
      <V2Industries />
      <V2Plans />
      <V2Coverage />
      <V2Faq />
      <V2Contact />
    </main>
    <Footer />
    <VariantSwitch current="v2" />
  </>;
}
