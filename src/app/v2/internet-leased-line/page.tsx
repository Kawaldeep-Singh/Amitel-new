import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { CommitmentV2, IllHeroV2, IllPlansV2, IllReasonsV2, IllWhatV2, IllWhyV2, ServiceVariantSwitch } from "@/components/services/ServiceV2";
import { illPage } from "@/data/services";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Internet Leased Line Provider in Delhi NCR | Amitel · Design V2",
  description: illPage.text,
  alternates: { canonical: routes.ill },
  /* Second design of the same page, for comparison only: out of search results. */
  robots: { index: false, follow: true },
};

/** Internet Leased Line, design V2: the copy and order of the client brief, as on the V1 page. */
export default function InternetLeasedLineV2Page() {
  return <>
    <Header />
    <main id="main">
      <IllHeroV2 />
      <IllWhatV2 />
      <IllReasonsV2 />
      <IllPlansV2 />
      <IllWhyV2 />
      <CommitmentV2 />
      <FeasibilityForm product={illPage.label} />
    </main>
    <Footer variant="v1" />
    <ServiceVariantSwitch current="v2" page="ill" />
  </>;
}
