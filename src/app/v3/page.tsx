import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VariantSwitch } from "@/components/layout/VariantSwitch";
import { V2Hero } from "@/components/v2/V2Hero";
import { V2Solutions } from "@/components/v2/V2Solutions";
import { V2Why } from "@/components/v2/V2Process";
import { V2Clients, V2Commitment, V2IndustryGrid } from "@/components/v2/V2Client";
import { V2Contact, V2Faq } from "@/components/v2/V2Closing";
import { v2Sans, v2Serif } from "@/components/v2/fonts";
import { siteCopy } from "@/data/home";

export const metadata: Metadata = {
  title: `${siteCopy.title} · Design V3`,
  description: siteCopy.description,
  robots: { index: false, follow: true },
};

/** V3: the V2 design with only the client-supplied copy, in the order of the client brief. */
export default function HomeV3Page() {
  return <>
    <Header />
    <main id="main" className={`v2 ${v2Sans.variable} ${v2Serif.variable}`}>
      <V2Hero clientOnly />
      <V2Commitment index="01" />
      <V2Solutions index="02" clientOnly />
      <V2IndustryGrid index="03" />
      <V2Clients index="04" />
      <V2Why index="05" />
      <V2Faq index="06" clientOnly />
      <V2Contact index="07" clientOnly />
    </main>
    <Footer />
    <VariantSwitch current="v3" />
  </>;
}
