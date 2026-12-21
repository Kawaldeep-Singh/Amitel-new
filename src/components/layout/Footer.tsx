import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { companyName, contact, footerCopy, footerServices, heroCoverageCities, socials } from "@/data/home";
import { routes as defaultRoutes, v1Routes } from "@/lib/routes";

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${companyName}, ${contact.address}`)}`;

const contactCards = [
  { label: footerCopy.cards.call, value: contact.phoneDisplay, href: contact.phoneHref, Icon: Phone, external: false },
  { label: footerCopy.cards.whatsapp, value: footerCopy.cards.whatsappValue, href: contact.whatsapp, Icon: MessageCircle, external: true },
  { label: footerCopy.cards.email, value: contact.email, href: `mailto:${contact.email}`, Icon: Mail, external: false },
  { label: footerCopy.cards.visit, value: footerCopy.cards.visitValue, href: mapsHref, Icon: MapPin, external: true },
];

function LinkColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return <div>
    <h2 className="text-xs font-semibold uppercase tracking-[.18em] text-white/45">{title}</h2>
    <ul className="mt-5 grid gap-3 text-sm">{children}</ul>
  </div>;
}

const linkClass = "group inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-white focus-visible:text-white";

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

      <Container className="relative pt-16 sm:pt-20">
        {/* Contact strip */}
        <div className="grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-5">
            <p className="t-h3">{footerCopy.ctaTitle}</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/55">{footerCopy.ctaText}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {contactCards.map(({ label, value, href, Icon, external }) => <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="footer-card group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-4 transition-colors hover:border-white/25 hover:bg-white/[.06]"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amitel-red/15 text-[#ff6b71] transition-colors group-hover:bg-amitel-red group-hover:text-white"><Icon size={18} aria-hidden="true" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-white/50">{label}</span>
                  <span className="mt-0.5 block truncate text-sm font-semibold text-white">{value}</span>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-white/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                {external && <span className="sr-only">(opens in a new tab)</span>}
              </a>
            </li>)}
          </ul>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 lg:col-span-4">
            <Link href={routes.home} aria-label="Amitel home" className="inline-flex rounded-xl bg-white px-3 py-2 shadow-[0_10px_30px_-12px_rgba(229,25,36,.45)]">
              <Image src="/images/logo/amitel-wordmark.webp" alt="Amitel" width={1200} height={348} sizes="144px" className="h-9 w-auto" />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-6 text-white/55">{footerCopy.description}</p>
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[.07] py-1.5 pl-2.5 pr-3.5 text-xs font-medium text-emerald-200">
              <span className="relative flex size-2"><span className="ping-soft absolute inline-flex size-full rounded-full bg-emerald-400 opacity-70" /><span className="relative inline-flex size-2 rounded-full bg-emerald-400" /></span>
              {footerCopy.availability}
            </p>
            <ul className="mt-7 flex gap-2" aria-label="Amitel on social media">
              {socials.map((social) => <li key={social.name}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Amitel on ${social.name} (opens in a new tab)`} className="flex size-11 items-center justify-center rounded-full border border-white/12 text-white/70 transition hover:-translate-y-0.5 hover:border-amitel-red hover:bg-amitel-red hover:text-white">
                  <SocialIcon name={social.name} className="size-[17px]" />
                </a>
              </li>)}
            </ul>
          </div>

          <nav aria-label="Services" className="col-span-2 sm:col-span-1 lg:col-span-3">
            <LinkColumn title={footerCopy.services}>
              {footerServices.map((item) => <li key={item.href}><Link className={linkClass} href={item.href}>{item.label}</Link></li>)}
            </LinkColumn>
          </nav>

          <nav aria-label="Company" className="col-span-1 lg:col-span-2">
            <LinkColumn title={footerCopy.company}>
              {companyLinks.map((item) => <li key={item.href}><Link className={linkClass} href={item.href}>{item.label}</Link></li>)}
            </LinkColumn>
          </nav>

          <div className="col-span-1 lg:col-span-3">
            <LinkColumn title={footerCopy.coverage}>
              {heroCoverageCities.map((city) => <li key={city} className="flex items-center gap-2 text-white/70"><span aria-hidden="true" className="size-1 rounded-full bg-amitel-red" />{city}</li>)}
            </LinkColumn>
            <address className="mt-6 max-w-[16rem] text-sm not-italic leading-6 text-white/45">{contact.address}</address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {footerCopy.year} {companyName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={routes.privacy} className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link href={routes.terms} className="transition-colors hover:text-white">Terms</Link>
            <Link href={routes.sitemap} className="transition-colors hover:text-white">Sitemap</Link>
            <a href="#main" className="group inline-flex items-center gap-2 font-medium text-white/70 transition-colors hover:text-white">
              {footerCopy.backToTop}
              <span className="flex size-8 items-center justify-center rounded-full border border-white/15 transition group-hover:-translate-y-0.5 group-hover:border-white/40"><ArrowUp size={14} aria-hidden="true" /></span>
            </a>
          </div>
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
