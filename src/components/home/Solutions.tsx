"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/Container";
import { ImageOrPlaceholder } from "@/components/ui/ImageOrPlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { solutionCopy, solutions } from "@/data/home";
import { gsap } from "@/lib/gsap";

gsap.registerPlugin(useGSAP);

const total = String(solutions.length).padStart(2, "0");

export function Solutions() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (!root.current || !track.current) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const trackEl = track.current!;
      const cards = gsap.utils.toArray<HTMLElement>(".solution-card", trackEl);
      const maxX = () => Math.max(0, trackEl.scrollWidth - (trackEl.parentElement?.clientWidth ?? window.innerWidth));
      let active = -1;

      const setActive = (index: number) => {
        if (index === active) return;
        active = index;
        if (counter.current) counter.current.textContent = String(index + 1).padStart(2, "0");
        cards.forEach((card, cardIndex) => gsap.to(card, {
          scale: cardIndex === index ? 1 : 0.94,
          opacity: cardIndex === index ? 1 : 0.55,
          duration: 0.45,
          ease: "power3.out",
          overwrite: "auto",
        }));
      };

      const move = gsap.to(trackEl, {
        x: () => -maxX(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${maxX() + window.innerHeight * 0.8}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progress.current) gsap.set(progress.current, { scaleX: self.progress });
            setActive(Math.round(self.progress * (cards.length - 1)));
          },
        },
      });
      setActive(0);

      /* Image parallax inside each card while the row slides */
      cards.forEach((card) => {
        const image = card.querySelector("[data-solution-image]");
        if (!image) return;
        gsap.fromTo(image, { xPercent: 7 }, {
          xPercent: -7,
          ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: move, start: "left right", end: "right left", scrub: true },
        });
      });
    });
    return () => media.revert();
  }, { scope: root });

  return <section id="solutions" ref={root} className="overflow-hidden bg-white py-16 sm:py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:pb-10 lg:pt-24">
    <Container>
      <SectionHeader
        eyebrow={solutionCopy.sectionEyebrow}
        title={solutionCopy.sectionTitle}
        description={solutionCopy.sectionDescription}
        action={<span className="font-mono text-sm font-semibold text-slate-400"><span ref={counter} className="text-amitel-ink">01</span> / {total}</span>}
      />
      <div className="solution-window -mx-4 mt-8 overflow-x-auto pb-5 sm:-mx-6 sm:mt-10 lg:mx-0 lg:overflow-visible lg:pb-0">
        <div ref={track} className="flex w-max snap-x snap-mandatory gap-5 px-4 sm:px-6 lg:gap-6 lg:px-0">
          {solutions.map((solution) => <article key={solution.number} className="solution-card group relative flex h-[25rem] w-[min(78vw,330px)] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-900/10 will-change-transform sm:h-[26rem] sm:w-[min(70vw,350px)] lg:h-[min(60vh,27rem)] lg:min-h-[23rem] lg:w-[min(27vw,350px)]">
            <div className="relative h-[46%] shrink-0 overflow-hidden bg-slate-100">
              <div data-solution-image className="absolute inset-y-0 -left-[10%] -right-[10%]">
                <ImageOrPlaceholder src={solution.image} alt={solution.alt} className="absolute inset-0" imageClassName="transition duration-700 group-hover:scale-[1.04]" sizes="(max-width: 640px) 78vw, (max-width: 1023px) 70vw, 400px" />
              </div>
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-amitel-ink/40 to-transparent" />
              <span aria-hidden="true" className="absolute right-3.5 top-3.5 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-amitel-ink shadow-sm">{solution.number} <span className="text-amitel-red">/ {total}</span></span>
            </div>
            <div className="flex min-h-0 flex-1 flex-col p-5 sm:p-6">
              <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[.2em] text-amitel-red">{solutionCopy.eyebrow}</p>
              <h3 className="font-display text-lg font-semibold leading-tight text-amitel-ink">{solution.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{solution.description}</p>
              <Link href={solution.href} className="mt-auto inline-flex min-h-10 items-center justify-between gap-3 self-start pt-3 text-sm font-bold text-amitel-ink transition-colors hover:text-amitel-red">
                {solutionCopy.explore}
                <span className="flex size-8 items-center justify-center rounded-full bg-amitel-red text-white transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"><ArrowUpRight size={16} aria-hidden="true" /></span>
              </Link>
            </div>
          </article>)}
        </div>
      </div>
      <div className="mt-8 hidden h-1 overflow-hidden rounded-full bg-slate-200 lg:block"><div ref={progress} className="h-full origin-left scale-x-0 rounded-full bg-amitel-red" /></div>
    </Container>
  </section>;
}
