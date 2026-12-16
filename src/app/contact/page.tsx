import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactHero, ContactOffice } from "@/components/contact/ContactSections";
import { Faq } from "@/components/home/ClientSections";
import { clientConnect } from "@/data/client";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Contact Us | Amitel",
  description: clientConnect.text,
  alternates: { canonical: routes.contact },
};

export default function ContactPage() {
  return <>
    <Header />
    <main id="main">
      <ContactHero />
      <ContactOffice />
      <Faq />
    </main>
    <Footer variant="v1" />
  </>;
}
