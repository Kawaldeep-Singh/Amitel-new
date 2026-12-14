import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
// import { VariantSwitch } from "@/components/layout/VariantSwitch";
import { V2Hero } from "@/components/v2/V2Hero";
import { V2Manifesto, V2Ticker } from "@/components/v2/V2Story";
import { V2Solutions } from "@/components/v2/V2Solutions";
import { V2Compare } from "@/components/v2/V2Compare";
import { V2Process, V2Why } from "@/components/v2/V2Process";
import { V2Plans } from "@/components/v2/V2Choose";
import { V2Clients, V2Commitment, V2IndustryGrid } from "@/components/v2/V2Client";
import { V2Contact, V2Coverage, V2Faq } from "@/components/v2/V2Closing";
import { v2Sans, v2Serif } from "@/components/v2/fonts";
import { siteCopy } from "@/data/home";

export const metadata: Metadata = {
  title: `${siteCopy.title} · Design V3`,
  description: siteCopy.description,
  /* Design comparison page: keep it out of search results so it never competes with "/". */
  robots: { index: false, follow: true },
};

export default function HomeV3Page() {
  /* The V2 typefaces wrap the whole page, so the header and footer match the content. */
  return <div className={`v2 ${v2Sans.variable} ${v2Serif.variable}`}>
    <Header />
    <main id="main">
      <V2Hero />
      <V2Commitment index="01" />
      <V2Ticker />
      <V2Manifesto index="02" />
      <V2Solutions index="03" />
      <V2Compare index="04" />
      <V2IndustryGrid index="05" />
      <V2Clients index="06" />
      <V2Process index="07" />
      <V2Why index="08" />
      <V2Coverage index="09" />
      <V2Plans index="10" />
      <V2Faq index="11" />
      <V2Contact index="12" />
    </main>
    <Footer />
    {/* Design switcher hidden for now; uncomment to compare V1 / V2 / V3 again. */}
    {/* <VariantSwitch current="v3" /> */}
  </div>;
}
