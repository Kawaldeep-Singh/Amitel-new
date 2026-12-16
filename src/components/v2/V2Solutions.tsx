"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { v2Solutions } from "@/data/v2";
import { clientOffer } from "@/data/client";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SectionLabel, SplitReveal } from "@/components/v2/primitives";

const total = String(v2Solutions.items.length).padStart(2, "0");

/** Core services. The About page passes its own heading. */
export function V2Solutions({ index: sectionIndex = "02", clientOnly = false, heading = clientOffer }: { index?: string; clientOnly?: boolean; heading?: { label?: string; title: string; text?: string } }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const blocks = gsap.utils.toArray<HTMLElement>("[data-solution]", root.current);
      const triggers = blocks.map((block, index) => ScrollTrigger.create({
        trigger: block,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => { if (self.isActive) setActive(index); },
      }));
      return () => triggers.forEach((trigger) => trigger.kill());
    });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} id="solutions" className="bg-white v2-section text-v2-ink">
    <div className="container-x">
      <div className="grid gap-6 border-b border-v2-line pb-10 lg:grid-cols-12 lg:items-end">
        <div className={heading.text ? "lg:col-span-7" : "lg:col-span-9"}>
          <SectionLabel index={sectionIndex}>{heading.label ?? (clientOnly ? null : v2Solutions.label)}</SectionLabel>
          <SplitReveal className="v2-display mt-6 v2-t-h2">{heading.title}</SplitReveal>
        </div>
        {heading.text && <p className="max-w-md v2-t-lead text-v2-ink/60 lg:col-span-4 lg:col-start-9">{heading.text}</p>}
      </div>

      <div className="grid lg:grid-cols-12 lg:gap-12">
        <ol className="lg:col-span-6">
          {v2Solutions.items.map((item, index) => <li key={item.number} data-solution className="flex flex-col justify-center border-b border-v2-line py-12 lg:min-h-[42vh] lg:py-10">
            <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-md lg:hidden">
              <Image src={item.image} alt={item.alt} fill sizes="90vw" className="object-cover" />
            </div>
            <p className="font-mono text-xs tracking-[.18em] text-v2-ink/45"><span className={`transition-colors duration-500 ${active === index ? "lg:text-amitel-red" : ""}`}>{item.number}</span> / {total}</p>
            <h3 className={`v2-display mt-4 v2-t-h3 transition-colors duration-500 ${active === index ? "" : "lg:text-v2-ink/25"}`}>{clientOnly ? <Link href={item.href} className="group/title inline-flex items-start gap-3 hover:text-amitel-red">{item.title}<ArrowUpRight aria-hidden="true" className="mt-[.15em] size-[.6em] shrink-0 transition-transform group-hover/title:-translate-y-0.5 group-hover/title:translate-x-0.5" /></Link> : item.title}</h3>
            <p className="mt-5 max-w-lg v2-t-body text-v2-ink/65">{item.description}</p>
            {!clientOnly && <><ul className="mt-6 grid gap-2.5">
              {item.points.map((point) => <li key={point} className="flex items-center gap-3 text-sm font-medium text-v2-ink/80"><span className="flex size-5 items-center justify-center rounded-full bg-amitel-red/10 text-amitel-red"><Check size={12} strokeWidth={3} aria-hidden="true" /></span>{point}</li>)}
            </ul>
            <Link href={item.href} className="group mt-8 inline-flex w-fit items-center gap-2 border-b border-v2-ink pb-1 text-sm font-semibold transition-colors hover:border-amitel-red hover:text-amitel-red">
              Explore {item.title}<ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link></>}
          </li>)}
        </ol>

        <div className="hidden lg:col-span-6 lg:block">
          <div className="sticky top-[20vh] mt-10 h-[56vh] overflow-hidden rounded-md bg-v2-ink">
            {v2Solutions.items.map((item, index) => <div key={item.number} aria-hidden={active !== index} className={`v2-stack-image absolute inset-0 ${active === index ? "is-active" : index < active ? "is-before" : ""}`}>
              <Image src={item.image} alt={active === index ? item.alt : ""} fill sizes="45vw" className="object-cover" />
            </div>)}
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-v2-ink/70 via-transparent to-transparent" />
            <div className="absolute inset-x-8 bottom-8 flex items-end justify-between text-white">
              <p className="v2-display text-[5.5rem] font-medium leading-none tracking-[-.06em]">{v2Solutions.items[active].number}</p>
              <div className="mb-3 flex gap-1.5">{v2Solutions.items.map((item, index) => <span key={item.number} className={`h-1 rounded-full transition-all duration-500 ${active === index ? "w-8 bg-white" : "w-3 bg-white/35"}`} />)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
