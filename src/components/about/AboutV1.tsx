"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cable, ChevronRight, Eye, Handshake, Phone, Quote, Target } from "lucide-react";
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
          <Image src="/images/journey/fiber-real.jpg" alt="Yellow fiber cables plugged into a network panel" fill preload fetchPriority="high" sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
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

/** Story icons for the second and third paragraphs, in order. */
const storyIcons = [Cable, Handshake];

/**
 * The story, word for word, centred and without photos: the first paragraph as the lead statement,
 * the other two as numbered cards side by side, and the closing line on the dark card.
 */
export function AboutStory() {
  const [lead, ...rest] = aboutStory.paragraphs;
  /* On wide screens the title breaks after its comma. */
  const [head, tail] = aboutStory.title.split(", ");
  return <section aria-labelledby="about-story" className="section-gap relative overflow-hidden bg-amitel-bg">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(#dbe2ea_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_30%,#000_15%,transparent_75%)]" />
    <Container className="relative">
      <div className="mx-auto max-w-4xl text-center">
        <p className="t-label inline-flex items-center gap-3 text-amitel-red"><span aria-hidden="true" className="h-px w-8 bg-amitel-red/50" />{aboutStory.label}<span aria-hidden="true" className="h-px w-8 bg-amitel-red/50" /></p>
        <h2 id="about-story" className="t-h2 mt-4 text-balance text-amitel-ink">{tail ? <>{head}, <span className="lg:block"><AccentTitle title={tail} accent="Business Connectivity" /></span></> : <AccentTitle title={aboutStory.title} accent="Business Connectivity" />}</h2>
        <Reveal><p className="t-h4 mx-auto mt-6 max-w-3xl text-balance font-medium text-slate-700">{lead}</p></Reveal>
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl gap-4 sm:gap-5 lg:mt-12 lg:grid-cols-2">
        {rest.map((paragraph, index) => {
          const Icon = storyIcons[index] ?? Cable;
          return <Reveal key={paragraph} delay={index * 0.08}>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_24px_60px_-45px_rgba(5,11,20,.45)] transition duration-300 hover:-translate-y-0.5 hover:border-red-200 sm:p-8">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-amitel-red transition-transform duration-300 group-hover:scale-x-100" />
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-red-50 text-amitel-red transition-colors duration-300 group-hover:bg-amitel-red group-hover:text-white"><Icon size={22} aria-hidden="true" /></span>
                <span aria-hidden="true" className="font-display text-4xl font-semibold leading-none text-transparent [-webkit-text-stroke:1.25px_#cbd5e1] transition-colors duration-300 group-hover:[-webkit-text-stroke-color:#e51924]">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p className="t-body mt-6 text-slate-600">{paragraph}</p>
            </div>
          </Reveal>;
        })}
      </div>

      <Reveal className="mx-auto mt-5 max-w-6xl sm:mt-6">
        <div className="relative isolate overflow-hidden rounded-3xl bg-amitel-ink px-6 py-10 text-center sm:px-12 sm:py-12">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_50%_0%,rgb(229_25_36/.3),transparent_70%)]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:40px_40px]" />
          <Quote aria-hidden="true" size={34} className="mx-auto text-amitel-red" />
          <p className="t-h3 mx-auto mt-4 max-w-4xl text-balance text-white">{aboutStory.closing}</p>
        </div>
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
