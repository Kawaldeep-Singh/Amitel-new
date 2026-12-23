"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Eye, Phone, Target } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/Container";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Reveal } from "@/components/ui/Reveal";
import { aboutHero, aboutMission, aboutStory, aboutVision } from "@/data/about";
import { clientConnect } from "@/data/client";
import { contact } from "@/data/home";
import { gsap } from "@/lib/gsap";
import { v1Routes } from "@/lib/routes";

gsap.registerPlugin(useGSAP);

/* About page, V1 design: dark, fiber-led. Copy lives in src/data/about.ts. */

const motionOk = "(prefers-reduced-motion: no-preference)";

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
      <div className="pb-12 pt-10 sm:pt-14 lg:col-span-7 lg:py-16">
        <nav aria-label="Breadcrumb" data-hero-fade>
          <ol className="flex items-center gap-2 text-sm text-white/60">
            <li><Link href={v1Routes.home} className="transition-colors hover:text-white">Home</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li aria-current="page" className="text-white">{aboutHero.label}</li>
          </ol>
        </nav>
        <h1 aria-label={aboutHero.h1} className="t-title mt-6">
          <span aria-hidden="true" className="block overflow-hidden pb-[.12em]"><span data-hero-line className="block">{aboutHero.h1Parts.before} <span className="t-accent t-accent-light">{aboutHero.h1Parts.accent}</span></span></span>
        </h1>
        <h2 data-hero-fade className="t-h3 mt-4 max-w-xl">{aboutHero.h2}</h2>
        <p data-hero-fade className="t-lead mt-4 max-w-lg text-white/75">{aboutHero.text}</p>
        <div data-hero-fade className="mt-8 flex flex-wrap gap-3 max-sm:flex-nowrap max-sm:gap-2">
          <a href="#feasibility" className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-amitel-red px-7 text-base font-semibold text-white transition-colors hover:bg-[#f0202b] max-sm:h-12 max-sm:flex-1 max-sm:justify-center max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[clamp(0.8125rem,3.7vw,0.9375rem)]">{clientConnect.title}<ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></a>
          <a href={contact.phoneHref} className="inline-flex h-14 items-center gap-2.5 rounded-full border border-white/25 px-6 text-base font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10 max-sm:h-12 max-sm:flex-1 max-sm:justify-center max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[clamp(0.8125rem,3.7vw,0.9375rem)]"><Phone size={16} aria-hidden="true" />{contact.phoneDisplay}</a>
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

/** Photo pair beside the story; its last paragraph closes the section as a large statement. */
export function AboutStory() {
  return <section aria-labelledby="about-story" className="bg-amitel-bg section-gap">
    <Container>
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal className="relative pb-16 pr-10 sm:pr-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-square">
            <Image src="/images/services/about-story-planning.jpg" alt="Amitel consultants planning an office network with a client team around a table" fill sizes="(max-width: 1023px) 90vw, 42vw" className="object-cover object-[50%_50%]" />
          </div>
          <div className="absolute bottom-0 right-0 aspect-[4/3] w-[58%] overflow-hidden rounded-2xl border-8 border-amitel-bg">
            <Image src="/images/services/about-story-engineer-hands.jpg" alt="Amitel engineer plugging a fibre cable into a router, with an optical power meter beside it" fill sizes="(max-width: 1023px) 55vw, 25vw" className="object-cover" />
          </div>
        </Reveal>
        <div>
          <p className="t-label mb-3 text-amitel-red max-lg:text-center">{aboutStory.label}</p>
          <h2 id="about-story" className="t-h2 text-amitel-ink max-lg:text-center"><AccentTitle title={aboutStory.title} accent="Business Connectivity" /></h2>
          <div className="mt-6 grid t-body max-w-xl gap-5 text-slate-600">
            {aboutStory.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </div>
      <Reveal>
        <p className="mt-14 max-w-5xl text-balance border-t border-slate-200 pt-10 t-h3 text-amitel-ink sm:mt-16 sm:pt-12 lg:max-w-none lg:whitespace-nowrap lg:text-[min(1.6vw,1.65rem)]">{aboutStory.closing}</p>
      </Reveal>
    </Container>
  </section>;
}

/** Vision and mission: two equal photo panels, each led by its name in large type. */
export function AboutPurpose() {
  const panels = [
    { ...aboutVision, accent: "Vision", Icon: Eye, image: "/images/stock/building.jpg", alt: "Office towers seen from street level" },
    { ...aboutMission, accent: "Mission", Icon: Target, image: "/images/journey/office-real.jpg", alt: "Bright modern office with a seating area" },
  ];
  return <section aria-label={`${aboutVision.title}, ${aboutMission.title}`} className="grid bg-amitel-ink text-white lg:grid-cols-2">
    {panels.map(({ Icon, ...panel }) => <article key={panel.title} className="group relative isolate flex min-h-[28rem] items-end overflow-hidden border-white/15 max-lg:last:border-t lg:min-h-[36rem] lg:last:border-l">
      <Image src={panel.image} alt={panel.alt} fill sizes="(max-width: 1023px) 100vw, 50vw" className="-z-20 object-cover transition-transform duration-1000 ease-out group-hover:scale-105" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-amitel-ink via-amitel-ink/80 to-amitel-ink/30" />
      <div className="w-full px-[5vw] py-12 max-lg:text-center lg:py-14">
        <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-2xl bg-amitel-red max-lg:mx-auto"><Icon size={26} /></span>
        <h2 className="t-h2 mt-5"><AccentTitle title={panel.title} accent={panel.accent} light /></h2>
        <span aria-hidden="true" className="mt-6 block h-1 w-16 rounded-full bg-amitel-red transition-[width] duration-700 group-hover:w-40 max-lg:mx-auto" />
        <p className="t-h3 mt-6 max-w-[30rem] max-lg:mx-auto">{panel.statement}</p>
        <p className="t-body mt-3 max-w-[30rem] text-pretty text-white/85 max-lg:mx-auto">{panel.text}</p>
      </div>
    </article>)}
  </section>;
}
