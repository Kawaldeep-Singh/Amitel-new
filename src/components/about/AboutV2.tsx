"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, Phone, Plus } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ClipImage, SectionLabel, SplitReveal, motionOkQuery } from "@/components/v2/primitives";
import { aboutExpertise, aboutHero, aboutMission, aboutStory, aboutVision, aboutWhy } from "@/data/about";
import { clientConnect } from "@/data/client";
import { contact } from "@/data/home";
import { gsap } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, SplitText);

/* About page, V2 design: editorial light. Copy lives in src/data/about.ts. */

/** Oversized headline with photos set into the line, over a picture that opens to full width on scroll. */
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

  /* From sm up the photos stretch, so every line of the headline reaches both margins. */
  const photoLine = "flex items-center gap-[.16em] whitespace-nowrap";
  const chip = "relative mt-[.1em] h-[.74em] overflow-hidden rounded-full sm:flex-1";
  const line = "block overflow-hidden pb-[.14em] -mb-[.06em]";

  return <section ref={root} className="v2-hero overflow-hidden bg-v2-paper pt-12 text-v2-ink lg:pt-15">
    <div className="container-x">
      <p data-v2-fade className="text-sm font-medium text-v2-ink/65">{aboutStory.label}</p>
      <h1 aria-label={aboutHero.title} className="v2-display mt-6 text-[clamp(2.5rem,7.6vw,8rem)] font-medium leading-[.98] tracking-[-.055em]">
        <span aria-hidden="true" className={line}><span data-v2-line className={photoLine}>
          <span>{aboutHero.parts.before}</span>
          <span data-chip className={`${chip} w-[1.5em] max-[380px]:hidden`}><Image src="/images/stock/building.jpg" alt="" fill sizes="(max-width: 639px) 80px, 45vw" className="object-cover object-[50%_60%]" /></span>
        </span></span>
        <span aria-hidden="true" className={line}><span data-v2-line className="v2-serif block pr-[.1em] font-normal italic tracking-[-.03em] text-amitel-red">{aboutHero.parts.accent}</span></span>
        <span aria-hidden="true" className={line}><span data-v2-line className={photoLine}>
          <span data-chip className={`${chip} w-[1.3em]`}><Image src="/images/journey/fiber-real.jpg" alt="" fill priority sizes="(max-width: 639px) 80px, 45vw" className="object-cover" /></span>
          <span>{aboutHero.parts.after}</span>
        </span></span>
      </h1>

      <div className="mt-8 grid gap-8 pb-12 lg:mt-10 lg:grid-cols-12 lg:items-end lg:pb-16">
        <p data-v2-fade className="max-w-xl v2-t-lead text-v2-ink/70 lg:col-span-6">{aboutHero.text}</p>
        <div data-v2-fade className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
          <a href="#v2-contact" className="group inline-flex h-14 items-center gap-3 rounded-full bg-amitel-red pl-6 pr-2 text-sm font-semibold text-white transition-colors hover:bg-v2-ink">{clientConnect.title}<span className="flex size-10 items-center justify-center rounded-full bg-white text-v2-ink transition-transform duration-300 group-hover:translate-y-0.5"><ArrowDown size={16} aria-hidden="true" /></span></a>
          <a href={contact.phoneHref} className="inline-flex h-14 items-center gap-2.5 rounded-full border border-v2-ink/20 px-6 text-sm font-semibold transition-colors hover:border-v2-ink"><Phone size={16} aria-hidden="true" />{contact.phoneDisplay}</a>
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

/** One statement whose words fill in with ink as it scrolls past. */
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
  return <section className="bg-white v2-section text-v2-ink">
    <div className="container-x">
      <SectionLabel index="01" />
      <p ref={ref} className="v2-display mt-8 max-w-6xl text-[clamp(1.75rem,4vw,3.75rem)] font-medium leading-[1.12] tracking-[-.04em]">{aboutStory.text}</p>
    </div>
  </section>;
}

export function AboutExpertise() {
  return <section className="bg-v2-paper v2-section text-v2-ink">
    <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
      <ClipImage src="/images/why/engineers.jpg" alt="Engineer repairing electronics under a work light" sizes="(max-width: 1023px) 90vw, 40vw" className="aspect-[4/3] rounded-md lg:col-span-5 lg:aspect-auto lg:min-h-[38rem]" imageClassName="object-[60%_50%]" />
      <div className="flex flex-col lg:col-span-7">
        <SectionLabel index="02" />
        <SplitReveal className="v2-display v2-t-h2 mt-6">{aboutExpertise.title}</SplitReveal>
        <p className="mt-6 max-w-xl v2-t-lead text-v2-ink/70">{aboutExpertise.text}</p>
        <dl className="mt-12 lg:mt-auto lg:pt-12">
          {aboutExpertise.points.map((point) => <div key={point.title} className="grid gap-2 border-t border-v2-ink/15 py-6 sm:grid-cols-2 sm:gap-8 lg:last:pb-0">
            <dt className="v2-t-h4">{point.title}</dt>
            <dd className="v2-t-body text-v2-ink/70">{point.text}</dd>
          </div>)}
        </dl>
      </div>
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
          <SplitReveal as="p" className="v2-display v2-t-statement mt-6">{item.text}</SplitReveal>
        </article>)}
      </div>
    </div>
  </section>;
}

/** Accordion on the left; the photo on the right follows the open reason. */
export function AboutWhy() {
  const [open, setOpen] = useState(0);
  return <section className="bg-v2-paper v2-section text-v2-ink">
    <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        <SectionLabel index="04" />
        <SplitReveal className="v2-display v2-t-h2 mt-6">{aboutWhy.title}</SplitReveal>
        <ul className="mt-10 border-b border-v2-ink/15">
          {aboutWhy.items.map((item, index) => {
            const isOpen = open === index;
            return <li key={item.title} className="border-t border-v2-ink/15">
              <h3>
                <button type="button" id={`why-q-${index}`} aria-expanded={isOpen} aria-controls={`why-a-${index}`} onClick={() => setOpen(index)} className={`group flex w-full items-center justify-between gap-6 py-6 text-left v2-t-h3 transition-colors ${isOpen ? "" : "text-v2-ink/60 hover:text-v2-ink"}`}>
                  {item.title}
                  <span aria-hidden="true" className={`flex size-10 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${isOpen ? "rotate-45 bg-amitel-red text-white" : "border border-v2-ink/20 group-hover:border-v2-ink"}`}><Plus size={17} /></span>
                </button>
              </h3>
              <div id={`why-a-${index}`} role="region" aria-labelledby={`why-q-${index}`} inert={!isOpen} className={`v2-accordion ${isOpen ? "is-open" : ""}`}>
                <div className="overflow-hidden">
                  <p className="max-w-xl pb-7 v2-t-lead text-v2-ink/70">{item.text}</p>
                  <div className="relative mb-7 aspect-[16/10] overflow-hidden rounded-md lg:hidden"><Image src={item.image} alt={item.alt} fill sizes="90vw" className="object-cover" /></div>
                </div>
              </div>
            </li>;
          })}
        </ul>
      </div>
      <div className="relative hidden min-h-[36rem] overflow-hidden rounded-md bg-v2-ink/10 lg:col-span-5 lg:block">
        {aboutWhy.items.map((item, index) => <Image key={item.title} src={item.image} alt={open === index ? item.alt : ""} fill sizes="38vw" className={`v2-stack-image object-cover ${open === index ? "is-active" : ""}`} />)}
      </div>
    </div>
  </section>;
}
