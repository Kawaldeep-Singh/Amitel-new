"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { LeadForm } from "@/components/home/FeasibilityForm";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { clientConnect } from "@/data/client";
import { contactHero, contactOffice } from "@/data/contact";
import { companyName, contact, footerCopy } from "@/data/home";
import { gsap } from "@/lib/gsap";
import { routes } from "@/lib/routes";

gsap.registerPlugin(useGSAP);

/* Contact page, in the same dark, fiber-led design as Home and About. */

const mapQuery = encodeURIComponent(`${companyName}, ${contact.address}`);

const channels = [
  { label: footerCopy.cards.call, value: contact.phoneDisplay, href: contact.phoneHref, Icon: Phone, external: false },
  { label: footerCopy.cards.whatsapp, value: footerCopy.cards.whatsappValue, href: contact.whatsapp, Icon: MessageCircle, external: true },
  { label: footerCopy.cards.email, value: contact.email, href: `mailto:${contact.email}`, Icon: Mail, external: false },
];

/** Ways to reach the team on the left, the enquiry form on the right, so both are there without scrolling. */
export function ContactHero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .fromTo(q("[data-contact-photo]"), { scale: 1.12 }, { scale: 1, duration: 2.2, ease: "power3.out" }, 0)
        .fromTo(q("[data-hero-line]"), { autoAlpha: 0, yPercent: 110 }, { autoAlpha: 1, yPercent: 0, duration: 1.1 }, 0.1)
        .fromTo(q("[data-hero-fade]"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.3)
        .fromTo(q("[data-hero-card]"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.1 }, 0.3);
    });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} className="hero-sky relative isolate overflow-hidden bg-amitel-ink text-white">
    <div data-contact-photo aria-hidden="true" className="absolute inset-0 -z-20">
      <Image src="/images/stock/building.jpg" alt="" fill preload sizes="100vw" className="object-cover object-[50%_40%]" />
    </div>
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-amitel-ink/70 lg:hidden" />
    <div aria-hidden="true" className="hero-sky-tint absolute inset-0 -z-10" />

    <Container className="grid gap-12 pb-14 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:py-16">
      <div className="lg:col-span-5 xl:pr-6">
        <nav aria-label="Breadcrumb" data-hero-fade>
          <ol className="flex items-center gap-2 text-sm text-white/60">
            <li><Link href={routes.home} className="transition-colors hover:text-white">Home</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li aria-current="page" className="text-white">{contactHero.label}</li>
          </ol>
        </nav>
        <h1 aria-label={contactHero.label} className="t-title mt-6">
          <span aria-hidden="true" className="block overflow-hidden pb-[.12em]"><span data-hero-line className="block">{contactHero.h1Parts.before} <span className="t-accent t-accent-light">{contactHero.h1Parts.accent}</span></span></span>
        </h1>
        <p data-hero-fade className="t-lead mt-4 max-w-md text-white/75">{clientConnect.text}</p>

        <ul data-hero-fade className="mt-9 border-t border-white/15 lg:mt-12">
          {channels.map(({ label, value, href, Icon, external }) => <li key={label} className="border-b border-white/15">
            <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-3.5 py-3.5 sm:py-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amitel-red text-white transition-colors group-hover:bg-white group-hover:text-amitel-red"><Icon size={18} aria-hidden="true" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-[.8125rem] leading-snug text-white/70">{label}</span>
                <span className="block font-display text-base font-semibold leading-snug tracking-[-.01em]">{value}</span>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-white/45 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              {external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          </li>)}
        </ul>
      </div>

      <div id="feasibility" data-hero-card className="scroll-mt-28 rounded-2xl bg-white p-5 text-amitel-ink shadow-2xl shadow-black/40 sm:p-8 lg:col-span-7">
        <h2 className="t-h3">{clientConnect.title}</h2>
        <LeadForm className="mt-6" />
      </div>
    </Container>
  </section>;
}

/** Office address beside a map of it. */
export function ContactOffice() {
  return <section aria-labelledby="contact-office" className="bg-amitel-bg section-gap">
    <Container>
      <Reveal className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white lg:h-[34rem]">
        <iframe
          src={`https://www.google.com/maps?q=${mapQuery}&z=15&output=embed`}
          title={contactOffice.mapTitle}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-80 w-full border-0 bg-slate-200 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[64%]"
        />
        <div className="relative flex flex-col bg-amitel-ink p-6 text-white sm:p-10 lg:h-full lg:w-[36%]">
          <h2 id="contact-office" className="t-h2 max-lg:text-center"><AccentTitle title={contactOffice.title} accent="Office" light /></h2>
          <dl className="mt-8 grid gap-7">
            <div className="flex gap-4">
              <MapPin size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-[#ff3b44]" />
              <div><dt className="t-small text-white/70">{contactOffice.addressLabel}</dt><dd className="t-body mt-1"><span className="block font-semibold">{companyName}</span>{contact.address}</dd></div>
            </div>
            <div className="flex gap-4">
              <Clock size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-[#ff3b44]" />
              <div><dt className="t-small text-white/70">{contactOffice.hoursLabel}</dt><dd className="mt-1 text-base font-semibold">{contactOffice.hours}</dd></div>
            </div>
          </dl>
          <a href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`} target="_blank" rel="noopener noreferrer" className="group mt-9 inline-flex h-14 items-center gap-2.5 self-start rounded-full bg-amitel-red px-7 text-base font-semibold transition-colors hover:bg-[#f0202b] focus-visible:outline-white lg:mt-auto">
            {contactOffice.directions}<ArrowUpRight size={17} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /><span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </Reveal>
    </Container>
  </section>;
}
