import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroNetwork } from "@/components/home/HeroNetwork";
import { ClientLogos, Commitment, Faq, Industries } from "@/components/home/ClientSections";
import { Solutions } from "@/components/home/Solutions";
import { DataJourney } from "@/components/home/DataJourney";
import { SpeedDuel } from "@/components/home/SpeedDuel";
import { WhyBento } from "@/components/home/WhyBento";
import { PlanFinder } from "@/components/home/PlanFinder";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { VariantSwitch } from "@/components/layout/VariantSwitch";

export default function HomePage() {
  return <>
    <Header />
    <main id="main">
      <HeroNetwork />
      <Commitment />
      <Solutions />
      <DataJourney />
      <Industries />
      <ClientLogos />
      <WhyBento />
      <SpeedDuel />
      <PlanFinder />
      <Faq />
      <FeasibilityForm />
    </main>
    <Footer />
    <VariantSwitch current="v1" />
  </>;
}
