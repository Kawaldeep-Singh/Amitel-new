import type { Metadata } from "next";
import AboutV1Page from "@/app/v1/about-us/page";
import { aboutHero } from "@/data/about";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "About Us | Amitel",
  description: aboutHero.text,
  alternates: { canonical: routes.about },
};

/*
 * Design V2 is hidden for now, so this page shows design V1 (src/app/v1/about-us/page.tsx).
 * To bring V2 back: uncomment the V2 code below, remove the V1 version, and undo the matching
 * "V2 hidden" comments in src/lib/routes.ts, src/app/v1/page.tsx and src/app/v1/about-us/page.tsx.
 */
export default function AboutPage() {
  return <AboutV1Page />;
}

/* ---------------- V2 (hidden) ---------------- */

// import { Header } from "@/components/layout/Header";
// import { Footer } from "@/components/layout/Footer";
// import { VariantSwitch } from "@/components/layout/VariantSwitch";
// import { AboutHero, AboutPurpose, AboutStory } from "@/components/about/AboutV2";
// import { V2Clients, V2Commitment } from "@/components/v2/V2Client";
// import { V2Why } from "@/components/v2/V2Process";
// import { V2Solutions } from "@/components/v2/V2Solutions";
// import { V2Contact } from "@/components/v2/V2Closing";
// import { v2Sans, v2Serif } from "@/components/v2/fonts";
// import { aboutExpertise } from "@/data/about";
//
// /** About page, design V2 (editorial light), in the order of the client brief. The V1 design lives at /v1/about-us. */
// export default function AboutPage() {
//   return <div className={`v2 ${v2Sans.variable} ${v2Serif.variable}`}>
//     <Header />
//     <main id="main">
//       <AboutHero />
//       <AboutStory />
//       <V2Solutions index="02" clientOnly heading={aboutExpertise} />
//       <AboutPurpose />
//       <V2Commitment index="04" light />
//       <V2Clients index="05" />
//       <V2Why index="06" paper />
//       <V2Contact index="07" clientOnly />
//     </main>
//     <Footer />
//     <VariantSwitch current="v2" page="about" />
//   </div>;
// }
