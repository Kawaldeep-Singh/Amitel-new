"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Lightbulb, Phone, Ruler, Users } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { aboutExpertise, aboutFacts, aboutHero, aboutMission, aboutStory, aboutVision, aboutWhy } from "@/data/about";
import { clientConnect } from "@/data/client";
import { contact } from "@/data/home";
import { gsap } from "@/lib/gsap";
import { v1Routes } from "@/lib/routes";

gsap.registerPlugin(useGSAP);

/* About page, V1 design: dark, fiber-led. Copy lives in src/data/about.ts. */

const motionOk = "(prefers-reduced-motion: no-preference)";
const h2Class = "font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem]";

/** Copy on the left; on the right the fiber panel photo, cut on a slant with a live red fiber along the cut. */
export function AboutHero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(motionOk, () => {
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .fromTo(q("[data-about-photo]"), { scale: 1.15 }, { scale: 1, duration: 2.2, ease: "power3.out" }, 0)
        .fromTo(q("[data-hero-line]"), { autoAlpha: 0, yPercent: 110 }, { autoAlpha: 1, yPercent: 0, duration: 1.1, stagger: 0.1 }, 0.1)
        .fromTo(q("[data-hero-fade]"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.4);
    });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} className="hero-sky relative isolate overflow-hidden bg-amitel-ink text-white">
    <Container className="relative z-10 grid lg:min-h-[min(40rem,calc(100svh-7rem))] lg:grid-cols-12 lg:items-center">
      <div className="pb-12 pt-10 sm:pt-14 lg:col-span-7 lg:pb-32 lg:pt-16">
        <nav aria-label="Breadcrumb" data-hero-fade>
          <ol className="flex items-center gap-2 text-sm text-white/60">
            <li><Link href={v1Routes.home} className="transition-colors hover:text-white">Home</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li aria-current="page" className="text-white">{aboutStory.label}</li>
          </ol>
        </nav>
        <h1 aria-label={aboutHero.title} className="mt-6 font-display text-[2.4rem] font-semibold leading-[1.06] tracking-[-0.04em] sm:text-[3.4rem] lg:text-[3.2rem] xl:text-[3.75rem]">
          <span aria-hidden="true" className="block overflow-hidden pb-[.06em]"><span data-hero-line className="block">{aboutHero.parts.before}</span></span>
          <span aria-hidden="true" className="block overflow-hidden pb-[.12em]"><span data-hero-line className="block text-[#ff3b44]">{aboutHero.parts.accent}</span></span>
          <span aria-hidden="true" className="block overflow-hidden pb-[.1em]"><span data-hero-line className="block">{aboutHero.parts.after}</span></span>
        </h1>
        <p data-hero-fade className="mt-5 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">{aboutHero.text}</p>
        <div data-hero-fade className="mt-8 flex flex-wrap gap-3">
          <a href="#feasibility" className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-amitel-red px-7 text-base font-semibold text-white transition-colors hover:bg-[#f0202b]">{clientConnect.title}<ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></a>
          <a href={contact.phoneHref} className="inline-flex h-14 items-center gap-2.5 rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"><Phone size={16} aria-hidden="true" />{contact.phoneDisplay}</a>
        </div>
      </div>
    </Container>

    <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[46%]">
      <div className="about-slant absolute inset-0 overflow-hidden">
        <div data-about-photo className="absolute inset-0">
          <Image src="/images/journey/fiber-real.jpg" alt="Yellow fiber cables plugged into a network panel" fill priority sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-amitel-ink/70 via-transparent to-amitel-ink/20" />
      </div>
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full overflow-visible lg:block">
        <path d="M24 0 L0 100" fill="none" stroke="#e51924" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <path d="M24 0 L0 100" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray="70 2000" vectorEffect="non-scaling-stroke" className="about-pulse" />
      </svg>
    </div>
  </section>;
}

/** Key facts card overlapping the hero, then the team. */
export function AboutExpertise() {
  const icons = [Users, Ruler, Lightbulb];
  return <section aria-labelledby="about-expertise" className="relative z-10 pb-16 sm:pb-20 lg:pb-24">
    <Container>
      <dl className="relative -top-8 -mb-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 gap-px shadow-xl shadow-slate-900/10 lg:-top-16 lg:-mb-16 lg:grid-cols-4">
        {aboutFacts.map((fact) => <div key={fact.label} className="flex flex-col bg-white p-5 sm:p-7">
          <dt className="text-sm text-slate-600">{fact.label}</dt>
          <dd className="order-first font-display text-2xl font-semibold tracking-tight text-amitel-ink sm:text-4xl">{fact.value}</dd>
        </div>)}
      </dl>

      <p className="mt-16 max-w-5xl font-display text-2xl font-medium leading-snug tracking-tight text-amitel-ink sm:mt-20 sm:text-3xl lg:text-[2.25rem]">{aboutStory.text}</p>

      <div className="mt-16 grid gap-12 sm:mt-20 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal className="relative pb-16 pr-10 sm:pr-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[5/5]">
            <Image src="/images/stock/team.jpg" alt="Team working together on laptops around a table" fill sizes="(max-width: 1023px) 90vw, 42vw" className="object-cover object-[50%_60%]" />
          </div>
          <div className="absolute bottom-0 right-0 aspect-[4/3] w-[58%] overflow-hidden rounded-2xl border-8 border-white">
            <Image src="/images/why/engineers.jpg" alt="Engineer repairing electronics under a work light" fill sizes="(max-width: 1023px) 55vw, 25vw" className="object-cover" />
          </div>
        </Reveal>
        <div>
          <h2 id="about-expertise" className={`${h2Class} text-amitel-ink`}>{aboutExpertise.title}</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">{aboutExpertise.text}</p>
          <ul className="mt-9 grid gap-7">
            {aboutExpertise.points.map((point, index) => {
              const Icon = icons[index];
              return <li key={point.title} className="flex gap-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amitel-red text-white"><Icon size={21} aria-hidden="true" /></span>
                <div><h3 className="font-display text-lg font-semibold text-amitel-ink">{point.title}</h3><p className="mt-1.5 max-w-md text-base leading-relaxed text-slate-600">{point.text}</p></div>
              </li>;
            })}
          </ul>
        </div>
      </div>
    </Container>
  </section>;
}

/** Vision and mission: two photo panels side by side; the one under the pointer opens wider. */
export function AboutPurpose() {
  const panels = [
    { ...aboutVision, image: "/images/stock/building.jpg", alt: "Office towers seen from street level" },
    { ...aboutMission, image: "/images/journey/office-real.jpg", alt: "Bright modern office with a seating area" },
  ];
  return <section aria-label={`${aboutVision.title}, ${aboutMission.title}`} className="flex flex-col bg-amitel-ink text-white lg:h-[34rem] lg:flex-row">
    {panels.map((panel) => <article key={panel.title} className="about-panel group relative isolate flex min-h-[24rem] items-end overflow-hidden lg:min-h-0">
      <Image src={panel.image} alt={panel.alt} fill sizes="(max-width: 1023px) 100vw, 62vw" className="-z-20 object-cover transition-transform duration-1000 ease-out group-hover:scale-105" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-amitel-ink via-amitel-ink/75 to-amitel-ink/25" />
      <div className="w-full px-[5vw] py-10 lg:py-14">
        <h2 className={h2Class}>{panel.title}</h2>
        {/* Fixed width, so the text does not rewrap while the panel grows */}
        <p className="mt-4 max-w-[27rem] lg:min-h-[5.6rem] text-base leading-relaxed text-white/85 sm:text-lg lg:w-[27rem] lg:max-w-[34vw]">{panel.text}</p>
        <span aria-hidden="true" className="mt-7 block h-1 w-12 rounded-full bg-amitel-red transition-[width] duration-700 group-hover:w-40" />
      </div>
    </article>)}
  </section>;
}

/** Reasons hang off a fiber line that lights up as you scroll. */
export function AboutWhy() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(motionOk, () => {
      gsap.fromTo(q("[data-spine]"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: q("[data-reasons]")[0], start: "top 62%", end: "bottom 62%", scrub: 0.4 } });
      (q("[data-reason]") as HTMLElement[]).forEach((item) => gsap.fromTo(item.querySelector("[data-node]"),
        { backgroundColor: "#ffffff", borderColor: "#cbd5e1", color: "#475569" },
        { backgroundColor: "#e51924", borderColor: "#e51924", color: "#ffffff", duration: 0.35, scrollTrigger: { trigger: item, start: "top 62%", toggleActions: "play none none reverse" } }));
    });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} aria-labelledby="about-why" className="bg-white py-16 sm:py-20 lg:py-24">
    <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <h2 id="about-why" className={`${h2Class} text-amitel-ink`}>{aboutWhy.title}</h2>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[1/1]">
            <Image src="/images/journey/core-real.jpg" alt="Network equipment in a server rack" fill sizes="(max-width: 1023px) 90vw, 38vw" className="object-cover object-[35%_50%]" />
          </div>
        </div>
      </div>
      <ol data-reasons className="relative grid gap-12 lg:col-span-7 lg:gap-20 lg:py-6">
        <span aria-hidden="true" className="absolute bottom-4 left-[23px] top-4 w-0.5 bg-slate-200" />
        <span aria-hidden="true" data-spine className="absolute bottom-4 left-[23px] top-4 w-0.5 origin-top bg-amitel-red" />
        {aboutWhy.items.map((item, index) => <li key={item.title} data-reason className="relative flex gap-6 sm:gap-8">
          <span data-node aria-hidden="true" className="relative flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-amitel-red bg-amitel-red font-display text-base font-semibold text-white">{index + 1}</span>
          <div className="pt-1.5">
            <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-amitel-ink sm:text-2xl">{item.title}</h3>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">{item.text}</p>
          </div>
        </li>)}
      </ol>
    </Container>
  </section>;
}
