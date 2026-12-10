import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroNetwork } from "@/components/home/HeroNetwork";
import { TrustMarquee } from "@/components/home/TrustMarquee";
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
      <TrustMarquee />
      <Solutions />
      <DataJourney />
      <SpeedDuel />
      <WhyBento />
      <PlanFinder />
      <FeasibilityForm />
    </main>
    <Footer />
    <VariantSwitch current="v1" />
  </>;
}
