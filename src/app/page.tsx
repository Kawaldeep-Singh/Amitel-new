import HomeV1Page from "@/app/v1/page";

/*
 * Design V2 is hidden for now, so this page shows design V1 (src/app/v1/page.tsx).
 * To bring V2 back: uncomment the V2 code below, remove the V1 version, and undo the matching
 * "V2 hidden" comments in src/lib/routes.ts, src/app/v1/page.tsx and src/app/v1/about-us/page.tsx.
 */
export default function HomePage() {
  return <HomeV1Page />;
}

/* ---------------- V2 (hidden) ---------------- */

// import { Header } from "@/components/layout/Header";
// import { Footer } from "@/components/layout/Footer";
// import { VariantSwitch } from "@/components/layout/VariantSwitch";
// import { V2Hero } from "@/components/v2/V2Hero";
// import { V2Solutions } from "@/components/v2/V2Solutions";
// import { V2Why } from "@/components/v2/V2Process";
// import { V2Clients, V2Commitment, V2IndustryGrid } from "@/components/v2/V2Client";
// import { V2Contact, V2Faq } from "@/components/v2/V2Closing";
// import { v2Sans, v2Serif } from "@/components/v2/fonts";
// /** Home page (design "V2"): the V2 design with only the client-supplied copy, in the order of the client brief. Title and description come from the root layout. */
// export default function HomePage() {
//   /* The V2 typefaces wrap the whole page, so the header and footer match the content. */
//   return <div className={`v2 ${v2Sans.variable} ${v2Serif.variable}`}>
//     <Header />
//     <main id="main">
//       <V2Hero clientOnly />
//       <V2Commitment index="01" />
//       <V2Solutions index="02" clientOnly />
//       <V2IndustryGrid index="03" />
//       <V2Clients index="04" />
//       <V2Why index="05" />
//       <V2Faq index="06" clientOnly />
//       <V2Contact index="07" clientOnly />
//     </main>
//     <Footer />
//     {/* Design switcher: V1 / V2 (this page). */}
//     <VariantSwitch current="v2" />
//   </div>;
// }
