import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { QuoteButton } from "@/components/layout/QuoteButton";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { commonCopy, companyName, contact, footerCopy, footerServices, heroCoverageCities, socials } from "@/data/home";
import { routes as defaultRoutes, v1Routes } from "@/lib/routes";

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${companyName}, ${contact.address}`)}`;

const contactCards = [
  { label: footerCopy.cards.call, value: contact.phoneDisplay, href: contact.phoneHref, Icon: Phone, external: false },
  { label: footerCopy.cards.whatsapp, value: footerCopy.cards.whatsappValue, href: contact.whatsapp, Icon: MessageCircle, external: true },
  { label: footerCopy.cards.email, value: contact.email, href: `mailto:${contact.email}`, Icon: Mail, external: false },
  { label: footerCopy.cards.visit, value: footerCopy.cards.visitValue, href: mapsHref, Icon: MapPin, external: true },
];

function LinkColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="max-lg:text-center">
    <h2 className="text-xs font-semibold uppercase tracking-[.18em] text-white/45">{title}</h2>
    <ul className="mt-5 grid gap-3.5 text-[0.9375rem]">{children}</ul>
  </div>;
}

const linkClass = "group inline-flex items-center text-white/70 transition-colors hover:text-white focus-visible:text-white";

/** A small red arrow that slides in before a link on hover. */
function LinkArrow() {
  return <ArrowRight aria-hidden="true" size={14} className="w-0 shrink-0 text-[#ff6b71] opacity-0 transition-all duration-200 group-hover:mr-1.5 group-hover:w-[14px] group-hover:opacity-100" />;
}

/** variant "v1" keeps the Home and About links inside the V1 design. */
export function Footer({ variant = "v2" }: { variant?: "v1" | "v2" }) {
  const routes = variant === "v1" ? v1Routes : defaultRoutes;
  const companyLinks = [
    { label: "About Us", href: routes.about },
    { label: "Blog", href: routes.blog },
    { label: "Contact", href: routes.contact },
    { label: "Privacy Policy", href: routes.privacy },
    { label: "Terms & Conditions", href: routes.terms },
    { label: "Sitemap", href: routes.sitemap },
  ];
  return (
    <footer className="footer-shell relative isolate overflow-hidden text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Amitel contact and site links</h2>
      <div aria-hidden="true" className="footer-grid pointer-events-none absolute inset-0 -z-10" />

      <Container className="relative pt-14 sm:pt-20">
        {/* Call to action: the question, the reply time and the two ways to start */}
        <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-amitel-red via-[#d4161f] to-[#9e0f17] px-6 py-9 shadow-[0_40px_90px_-50px_rgba(229,25,36,.8)] sm:px-10 sm:py-11 lg:px-14 lg:py-12">
          <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.12] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:36px_36px] [mask-image:linear-gradient(to_left,#000,transparent_75%)]" />
          <div aria-hidden="true" className="absolute -right-20 -top-28 -z-10 size-80 rounded-full border border-white/15" />
          <div aria-hidden="true" className="absolute -right-6 -top-14 -z-10 size-48 rounded-full border border-white/15" />
          <div className="grid gap-7 xl:grid-cols-12 xl:items-center xl:gap-10">
            <div className="max-lg:text-center xl:col-span-7">
              <p className="t-h2 text-balance text-white">{footerCopy.ctaTitle}</p>
              <p className="mt-3 max-w-xl text-[0.9375rem] leading-7 text-white/80 max-lg:mx-auto">{footerCopy.ctaText}</p>
            </div>
            <div className="flex flex-wrap gap-3 max-lg:justify-center max-sm:flex-nowrap xl:col-span-5 xl:justify-end">
              <QuoteButton className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-white px-7 text-base font-semibold text-amitel-red shadow-lg transition hover:bg-amitel-ink hover:text-white max-sm:h-12 max-sm:flex-1 max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[0.875rem]">
                {commonCopy.getQuote}<ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </QuoteButton>
              <a href={contact.phoneHref} className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/40 px-6 text-base font-semibold text-white transition hover:border-white hover:bg-white/10 max-sm:h-12 max-sm:flex-1 max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[0.875rem]">
                <Phone size={17} aria-hidden="true" />{contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Ways to reach us */}
        <ul className="mt-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
          {contactCards.map(({ label, value, href, Icon, external }) => <li key={label}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-4 transition max-sm:flex-col max-sm:items-start max-sm:gap-3 max-sm:p-3.5 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[.06]"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amitel-red/15 text-[#ff6b71] transition-colors group-hover:bg-amitel-red group-hover:text-white"><Icon size={18} aria-hidden="true" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-white/50">{label}</span>
                <span className="mt-0.5 block text-[0.9375rem] font-semibold leading-snug text-white max-sm:text-[0.8125rem] sm:truncate">{value}</span>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-white/30 max-sm:hidden transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              {external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          </li>)}
        </ul>

        {/* Main grid */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-white/10 py-14 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 max-lg:text-center lg:col-span-4">
            <Link href={routes.home} aria-label="Amitel home" className="inline-flex">
              <Image src="/images/logo/amitel-wordmark-light.webp" alt="Amitel" width={1200} height={348} sizes="200px" className="h-12 w-auto" />
            </Link>
            <p className="mt-6 max-w-xs text-[0.9375rem] leading-7 text-white/60 max-lg:mx-auto">{footerCopy.description}</p>
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[.07] py-1.5 pl-2.5 pr-3.5 text-xs font-medium text-emerald-200">
              <span className="relative flex size-2"><span className="ping-soft absolute inline-flex size-full rounded-full bg-emerald-400 opacity-70" /><span className="relative inline-flex size-2 rounded-full bg-emerald-400" /></span>
              {footerCopy.availability}
            </p>
            <ul className="mt-7 flex gap-2 max-lg:justify-center" aria-label="Amitel on social media">
              {socials.map((social) => <li key={social.name}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Amitel on ${social.name} (opens in a new tab)`} className="flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/[.03] text-white/70 transition hover:-translate-y-0.5 hover:border-amitel-red hover:bg-amitel-red hover:text-white">
                  <SocialIcon name={social.name} className="size-[17px]" />
                </a>
              </li>)}
            </ul>
          </div>

          <nav aria-label="Services" className="col-span-2 sm:col-span-1 lg:col-span-3">
            <LinkColumn title={footerCopy.services}>
              {footerServices.map((item) => <li key={item.href}><Link className={linkClass} href={item.href}><LinkArrow />{item.label}</Link></li>)}
            </LinkColumn>
          </nav>

          <nav aria-label="Company" className="col-span-2 sm:col-span-1 lg:col-span-2">
            <LinkColumn title={footerCopy.company}>
              {companyLinks.map((item) => <li key={item.href}><Link className={linkClass} href={item.href}><LinkArrow />{item.label}</Link></li>)}
            </LinkColumn>
          </nav>

          <div className="col-span-2 max-lg:text-center lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[.18em] text-white/45">{footerCopy.coverage}</h2>
            <ul className="mt-5 flex flex-wrap gap-2 max-lg:justify-center">
              {heroCoverageCities.map((city) => <li key={city} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 text-[0.8125rem] font-medium text-white/75"><span aria-hidden="true" className="size-1.5 rounded-full bg-amitel-red" />{city}</li>)}
            </ul>
            <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="group mt-6 flex max-w-[18rem] items-start gap-3 text-left text-[0.9375rem] max-lg:mx-auto leading-6 text-white/60 transition-colors hover:text-white">
              <MapPin size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-[#ff6b71]" />
              <address className="not-italic">{contact.address}</address>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-4 border-t border-white/10 py-6 text-[0.8125rem] text-white/50 sm:flex-row sm:justify-between">
          <p>© {footerCopy.year} {companyName}. All rights reserved.</p>
          <a href="#main" className="group inline-flex items-center gap-2 font-medium text-white/70 transition-colors hover:text-white">
            {footerCopy.backToTop}
            <span className="flex size-9 items-center justify-center rounded-full border border-white/15 transition group-hover:-translate-y-0.5 group-hover:border-amitel-red group-hover:bg-amitel-red"><ArrowUp size={15} aria-hidden="true" /></span>
          </a>
        </div>
      </Container>

      {/* Oversized wordmark, revealed by a CSS scroll-driven animation (no JS) */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="footer-wordmark font-display font-bold leading-[.78] tracking-[-.06em]">AMITEL</p>
      </div>

      {/* Floating quick actions */}
      <div className="fixed bottom-5 right-5 z-30 hidden flex-col gap-3 xl:flex">
        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with Amitel on WhatsApp (opens in a new tab)" className="relative flex size-14 items-center justify-center rounded-full bg-[#1fa855] text-white shadow-lg transition hover:scale-105">
          <span aria-hidden="true" className="ping-soft absolute inset-0 rounded-full border-2 border-[#1fa855]" />
          <MessageCircle size={22} aria-hidden="true" />
        </a>
        <a href={contact.phoneHref} aria-label={`Call Amitel at ${contact.phoneDisplay}`} className="flex size-14 items-center justify-center rounded-full bg-amitel-red text-white shadow-lg transition hover:scale-105"><Phone size={20} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
