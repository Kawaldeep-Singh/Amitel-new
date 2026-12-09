import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageOrPlaceholder } from "@/components/ui/ImageOrPlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TiltCard } from "@/components/ui/TiltCard";
import { HeroVideo } from "@/components/home/HeroVideo";
import { FeasibilityForm } from "@/components/home/FeasibilityForm";
import { contact, heroCoverageCities, solutions, trustCopy } from "@/data/home";
import { routes } from "@/lib/routes";
import { IsoCityScene } from "./IsoCityScene";

export function TrustStrip() {
  return <section className="relative overflow-hidden bg-white py-10 sm:py-12">
    <div aria-hidden="true" className="bg-iso pointer-events-none absolute inset-0 opacity-60" />
    <Container className="relative">
      <p className="text-xs font-bold uppercase tracking-widest text-amitel-red">{trustCopy.label}</p>
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {trustCopy.stats.map((stat, index) => <div key={index} className="rounded-2xl border border-slate-200 bg-white/90 p-5"><strong className="font-display text-2xl text-amitel-navy sm:text-3xl">{stat.value}</strong><p className="mt-1 text-sm text-slate-600">{stat.label}</p></div>)}
      </div>
      <div className="mt-6 flex gap-3 overflow-hidden" aria-label={trustCopy.logoAriaLabel}>{trustCopy.logos.map((logo, index) => <span key={index} className="min-w-[170px] flex-1 rounded-xl border border-dashed border-slate-200 bg-white px-4 py-3 text-center text-xs font-semibold text-slate-400">{logo}</span>)}</div>
    </Container>
  </section>;
}

export function Industries() {
  const industries = [
    { name: "Offices", image: "/images/stock/office.jpg" },
    { name: "Clinics", image: "/images/stock/team.jpg" },
    { name: "Schools", image: "/images/stock/workspace.jpg" },
    { name: "Factories", image: "/images/stock/building.jpg" },
  ];
  return <section id="industries" className="bg-amitel-ink py-16 text-white sm:py-20 lg:py-24">
    <Container>
      <SectionHeader eyebrow="Industries" title="Built for the way you work" light />
      <div className="mt-10 flex flex-col gap-4 lg:h-80 lg:flex-row">
        {industries.map((industry, index) => <div key={industry.name} className="group relative h-52 flex-1 overflow-hidden rounded-2xl bg-amitel-navy transition-[flex] duration-500 hover:flex-[1.5] lg:h-full">
          <ImageOrPlaceholder src={industry.image} alt="" className="absolute inset-0" sizes="(max-width:1023px) 90vw, 24vw" imageClassName="opacity-65 transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-amitel-ink via-amitel-ink/25 to-transparent" />
          <div className="absolute bottom-5 left-5"><span className="font-mono text-xs text-red-300">0{index + 1} / 04</span><h3 className="mt-1 font-display text-xl font-semibold">{industry.name}</h3></div>
        </div>)}
      </div>
    </Container>
  </section>;
}

export function Coverage() {
  return <section id="coverage" className="bg-blueprint py-16 sm:py-20 lg:py-24">
    <Container className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <SectionHeader eyebrow="Coverage" title="Dedicated connectivity across Delhi NCR" description="Check availability for your office and our team will confirm the right connection for your address." />
        {/* REVIEW: confirm real service coverage for each city. */}
        <div className="mt-7 flex flex-wrap gap-2">{heroCoverageCities.map((city) => <span key={city} className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-amitel-navy"><MapPin size={12} className="text-amitel-red" />{city}</span>)}</div>
        <Button href="#feasibility" className="mt-7">Check availability at your address<ArrowRight size={16}/></Button>
      </div>
      <div className="lg:col-span-7"><IsoCityScene /></div>
    </Container>
  </section>;
}

export function Testimonials() {
  return <section className="bg-white py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader eyebrow="Client voices" title="Built around business needs" />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[1,2,3].map((item) => <TiltCard key={item} maxRotation={4} className="border border-slate-200 bg-amitel-bg p-6"><p className="font-mono text-xs font-bold text-amitel-red">REPLACE WITH REAL TESTIMONIALS</p><p className="mt-5 text-sm leading-7 text-slate-600">[CLIENT TESTIMONIAL]</p><p className="mt-8 text-xs font-semibold text-amitel-navy">[CLIENT NAME · COMPANY]</p></TiltCard>)}
      </div>
    </Container>
  </section>;
}

export function Insights() {
  return <section className="bg-blueprint py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader eyebrow="Explore more" title="Explore your network options" action={<Link href={routes.blog} className="text-sm font-semibold text-amitel-red">Visit the blog →</Link>} />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {solutions.slice(0,3).map((solution) => <TiltCard key={solution.number} maxRotation={4} className="overflow-hidden border border-slate-200 bg-white">
          <Link href={solution.href} className="group block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-amitel-red">
            <ImageOrPlaceholder src={solution.image} alt={solution.alt} className="h-48" sizes="(max-width:767px) 90vw, 30vw" />
            <div className="p-6"><span className="font-mono text-xs text-amitel-red">SOLUTION {solution.number}</span><h3 className="mt-2 font-display text-lg font-semibold text-amitel-navy">{solution.title}</h3><p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{solution.description}</p><span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-amitel-red">Explore<ArrowRight size={15}/></span></div>
          </Link>
        </TiltCard>)}
      </div>
    </Container>
  </section>;
}

export function Faq() {
  const questions = [
    { q: "Is the bandwidth dedicated?", a: "Amitel Internet Leased Line provides dedicated capacity for your business connection." },
    { q: "Are upload and download speeds symmetric?", a: "Our dedicated plans support consistent upload and download speeds." },
    { q: "How do I check availability?", a: "Share your office pincode and address in the enquiry form. Our team will confirm feasibility for your location." },
    { q: "How do I contact support?", a: "Call our support team using the contact number below." },
  ];
  return <section id="faq" className="bg-white py-16 sm:py-20 lg:py-24">
    <Container className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5"><SectionHeader eyebrow="FAQ" title="Answers before you get started" /><a href={contact.phoneHref} className="mt-6 inline-block text-sm font-semibold text-amitel-red">Call {contact.phoneDisplay} →</a></div>
      <div className="space-y-3 lg:col-span-7">{questions.map((item) => <details key={item.q} className="group rounded-2xl border border-slate-200 bg-amitel-bg p-5"><summary className="cursor-pointer list-none pr-6 font-semibold text-amitel-navy marker:hidden">{item.q}<span className="float-right text-amitel-red group-open:rotate-45">+</span></summary><p className="mt-3 text-sm leading-6 text-slate-600">{item.a}</p></details>)}</div>
    </Container>
  </section>;
}

export function FinalCta() {
  return <div className="v2-final relative isolate overflow-hidden bg-amitel-ink">
    <HeroVideo />
    <div aria-hidden="true" className="absolute inset-0 bg-amitel-ink/85" />
    <FeasibilityForm variant2 />
  </div>;
}
