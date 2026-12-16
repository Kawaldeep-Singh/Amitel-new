"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Phone } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ClipImage, SectionLabel, SplitReveal, motionOkQuery } from "@/components/v2/primitives";
import { aboutHero, aboutMission, aboutStory, aboutVision } from "@/data/about";
import { clientConnect } from "@/data/client";
import { contact } from "@/data/home";
import { gsap } from "@/lib/gsap";
import { routes } from "@/lib/routes";

gsap.registerPlugin(useGSAP, SplitText);

/* About page, V2 design: editorial light. Copy lives in src/data/about.ts. */

/** One-line headline with a photo set into it, over a picture that opens to full width on scroll. */
export function AboutHero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .fromTo(q("[data-v2-line]"), { autoAlpha: 0, yPercent: 110 }, { autoAlpha: 1, yPercent: 0, duration: 1.2, stagger: 0.1 }, 0.1)
        .from(q("[data-chip]"), { clipPath: "inset(0% 100% 0% 0% round 999px)", duration: 1.1, stagger: 0.15, ease: "expo.inOut" }, 0.5)
        .fromTo(q("[data-v2-fade]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.5);
      gsap.fromTo(q("[data-wide]"), { clipPath: "inset(0% 5% 0% 5% round 12px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: q("[data-wide]")[0], start: "top 80%", end: "top 15%", scrub: true } });
      gsap.fromTo(q("[data-wide-image]"), { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: q("[data-wide]")[0], start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} className="v2-hero overflow-hidden bg-v2-paper pt-12 text-v2-ink lg:pt-15">
    <div className="container-x">
      <nav aria-label="Breadcrumb" data-v2-fade>
        <ol className="flex items-center gap-2 text-sm font-medium text-v2-ink/65">
          <li><Link href={routes.home} className="transition-colors hover:text-amitel-red">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-v2-ink">{aboutHero.label}</li>
        </ol>
      </nav>
      {/* The photo takes whatever width the words leave, so the line always reaches both margins. */}
      <h1 aria-label={aboutHero.h1} className="v2-display mt-5 text-[clamp(3rem,13.5vw,14rem)] font-medium leading-[.98] tracking-[-.055em]">
        <span aria-hidden="true" className="-mb-[.06em] block overflow-hidden pb-[.14em]"><span data-v2-line className="flex items-center gap-[.14em] whitespace-nowrap">
          <span>{aboutHero.h1Parts.before}</span>
          <span data-chip className="relative mt-[.1em] h-[.72em] min-w-0 flex-1 overflow-hidden rounded-full"><Image src="/images/journey/fiber-real.jpg" alt="" fill priority sizes="35vw" className="object-cover" /></span>
          <span className="v2-serif pr-[.06em] font-normal italic tracking-[-.03em] text-amitel-red">{aboutHero.h1Parts.accent}</span>
        </span></span>
      </h1>

      <div className="mt-8 grid gap-8 pb-12 lg:mt-10 lg:grid-cols-12 lg:gap-16 lg:pb-16">
        <h2 data-v2-fade className="v2-display v2-t-h2 text-balance lg:col-span-6">{aboutHero.h2}</h2>
        <div data-v2-fade className="lg:col-span-6">
          <p className="max-w-xl v2-t-lead text-v2-ink/70">{aboutHero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#v2-contact" className="group inline-flex h-14 items-center gap-3 rounded-full bg-amitel-red pl-6 pr-2 text-sm font-semibold text-white transition-colors hover:bg-v2-ink">{clientConnect.title}<span className="flex size-10 items-center justify-center rounded-full bg-white text-v2-ink transition-transform duration-300 group-hover:translate-y-0.5"><ArrowDown size={16} aria-hidden="true" /></span></a>
            <a href={contact.phoneHref} className="inline-flex h-14 items-center gap-2.5 rounded-full border border-v2-ink/20 px-6 text-sm font-semibold transition-colors hover:border-v2-ink"><Phone size={16} aria-hidden="true" />{contact.phoneDisplay}</a>
          </div>
        </div>
      </div>
    </div>
    <div data-wide className="relative h-[62vw] max-h-[44rem] min-h-72 overflow-hidden lg:h-[46vw]">
      <div data-wide-image className="absolute inset-x-0 -inset-y-[8%]">
        <Image src="/images/stock/team.jpg" alt="Team working together on laptops around a table" fill sizes="100vw" className="object-cover object-[50%_35%]" />
      </div>
    </div>
  </section>;
}

/** Photo beside the story, then a closing statement whose words fill in with ink as it scrolls past. */
export function AboutStory() {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      const split = SplitText.create(ref.current, { type: "words", aria: "none" });
      gsap.fromTo(split.words, { opacity: 0.18 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 55%", scrub: true } });
      return () => split.revert();
    });
    return () => mm.revert();
  }, { scope: ref });
  return <section className="bg-v2-paper v2-section text-v2-ink">
    <div className="container-x">
      <SectionLabel index="01">{aboutStory.label}</SectionLabel>
      <SplitReveal className="v2-display v2-t-h2 mt-6 max-w-5xl">{aboutStory.title}</SplitReveal>
      <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-16">
        <ClipImage src="/images/journey/office-real.jpg" alt="Bright modern office with a seating area" sizes="(max-width: 1023px) 90vw, 45vw" className="aspect-[4/3] rounded-md lg:col-span-6 lg:aspect-auto lg:min-h-[28rem]" imageClassName="object-[30%_50%]" />
        <div className="lg:col-span-6 lg:self-center">
          {aboutStory.paragraphs.map((paragraph) => <p key={paragraph} className="border-t border-v2-ink/15 py-6 v2-t-lead text-v2-ink/70 last:pb-0">{paragraph}</p>)}
        </div>
      </div>
      <p ref={ref} className="v2-display mt-16 max-w-6xl text-[clamp(1.75rem,4vw,3.75rem)] font-medium leading-[1.12] tracking-[-.04em] lg:mt-24">{aboutStory.closing}</p>
    </div>
  </section>;
}

/** Vision and mission as two large statements, stepped across the page. */
export function AboutPurpose() {
  return <section className="bg-v2-ink v2-section text-white">
    <div className="container-x">
      <SectionLabel index="03" light />
      <div className="mt-10 grid gap-16 lg:grid-cols-12 lg:gap-y-20">
        {[aboutVision, aboutMission].map((item, index) => <article key={item.title} className={index ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-8"}>
          <h2 className="v2-serif text-[clamp(2.5rem,5vw,4.5rem)] italic leading-none tracking-[-.02em] text-[#ff4a52]">{item.title}</h2>
          <SplitReveal as="p" className="v2-display v2-t-statement mt-6">{item.statement}</SplitReveal>
          <p className="mt-6 max-w-xl v2-t-lead text-white/70">{item.text}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
