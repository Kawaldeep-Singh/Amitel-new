"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Phone, Wifi, type LucideIcon } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { clientConnect } from "@/data/client";
import { contact } from "@/data/home";
import { gsap } from "@/lib/gsap";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type Page = { label?: string; title: string; accent: string; subtitle: string; text: string; image: string; alt: string; office?: string; stages?: { title: string; text: string }[] };
/** stages: left out, the hero is the text and the photo only. icons: one per stage, in order. photoClass: which part of the photo stays in view. The title is one line from tablets up and two on phones, where the red words make the second. */
type Props = { page: Page; icons?: LucideIcon[]; photoClass: string };

const fiberPath = "M0 112 H976 Q1000 112 1000 88 V0";

/**
 * Hero of a service page, drawn as a cutaway: the customer's office on top, the Amitel network underneath.
 * One live fiber leaves Amitel, passes each stage, then rises into the office.
 */
export function ServiceHero({ page, icons = [], photoClass }: Props) {
  const root = useRef<HTMLElement>(null);
  const stages = page.stages ?? [];
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .fromTo(q("[data-service-photo]"), { scale: 1.12 }, { scale: 1, duration: 2.2, ease: "power3.out" }, 0)
        .fromTo(q("[data-hero-line]"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.1 }, 0.1)
        .fromTo(q("[data-hero-fade]"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.3)
        .fromTo(q("[data-hero-fiber]"), { clipPath: "inset(-10px 100% -10px -10px)" }, { clipPath: "inset(-10px -10px -10px -10px)", duration: 1.6, ease: "power2.inOut" }, 0.6)
        .fromTo(q("[data-hero-stage]"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.25 }, 0.8)
        .fromTo(q("[data-hero-office]"), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "back.out(1.8)" }, 1.9);
    });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} className="svc-hero overflow-hidden bg-gradient-to-b from-white to-amitel-bg text-amitel-ink">
    <Container className="pt-8 sm:pt-10">
      <nav aria-label="Breadcrumb" data-hero-fade>
        <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
          <li><Link href={routes.home} className="transition-colors hover:text-amitel-red">Home</Link></li>
          <li aria-hidden="true"><ChevronRight size={14} /></li>
          <li aria-current="page" className="text-amitel-ink">{page.label ?? page.title}</li>
        </ol>
      </nav>
      <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8 xl:gap-12">
        <div className="lg:col-span-6 xl:col-span-7">
          <h1 data-hero-line className="t-title text-[clamp(1.875rem,8.2vw,2.3rem)] [&_em]:block [&_em]:whitespace-nowrap sm:whitespace-nowrap sm:text-[clamp(1.75rem,5.4vw,2.5rem)] sm:[&_em]:inline lg:text-[clamp(1.6rem,2.65vw,2.4rem)] xl:text-[clamp(2.2rem,3.1vw,3.15rem)]"><AccentTitle title={page.title} accent={page.accent} /></h1>
          <h2 data-hero-fade className="t-h3 mt-4">{page.subtitle}</h2>
        </div>
        <div className="lg:col-span-6 xl:col-span-5">
          <p data-hero-fade className="t-lead max-w-xl text-slate-600">{page.text}</p>
          <div data-hero-fade className="mt-6 flex flex-wrap gap-3 max-sm:flex-nowrap max-sm:gap-2">
            <a href="#feasibility" className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-amitel-red px-7 text-base font-semibold text-white transition-colors hover:bg-amitel-red-dark max-sm:h-12 max-sm:flex-1 max-sm:justify-center max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[clamp(0.8125rem,3.7vw,0.9375rem)]">{clientConnect.title}<ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></a>
            <a href={contact.phoneHref} className="inline-flex h-14 items-center gap-2.5 rounded-full border border-slate-300 px-6 text-base font-semibold transition-colors hover:border-amitel-ink hover:bg-white max-sm:h-12 max-sm:flex-1 max-sm:justify-center max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-[clamp(0.8125rem,3.7vw,0.9375rem)]"><Phone size={16} aria-hidden="true" />{contact.phoneDisplay}</a>
          </div>
        </div>
      </div>

      <div className="relative mt-8 overflow-hidden rounded-3xl bg-amitel-ink text-white lg:mt-10">
        <div className={cn("relative h-64 overflow-hidden sm:h-80", stages.length ? "lg:h-[clamp(16rem,34svh,26rem)]" : "lg:h-[clamp(20rem,48svh,32rem)]")}>
          <div data-service-photo className="absolute inset-0"><Image src={page.image} alt={page.alt} fill preload fetchPriority="high" sizes="(max-width: 1440px) 95vw, 1400px" className={cn("object-cover", photoClass)} /></div>
        </div>

        {stages.length > 0 && <div className="relative px-5 py-7 sm:px-8 lg:pb-6 lg:pt-0 lg:pl-9 lg:pr-48">
          {/* Fiber: upright beside the stages on small screens, along them and up into the office on large ones */}
          <span aria-hidden="true" className="hero-sky-fiber absolute -top-14 bottom-14 left-[2.5rem] w-0.5 rotate-180 sm:left-[3.25rem] lg:hidden" />
          <svg aria-hidden="true" data-hero-fiber viewBox="0 0 1000 240" preserveAspectRatio="none" fill="none" className="absolute -top-16 left-44 right-24 hidden h-60 w-[calc(100%-17rem)] overflow-visible lg:block">
            <path d={fiberPath} stroke="#e51924" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            <path d={fiberPath} stroke="#fff" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="svc-lift" />
          </svg>
          <p data-hero-office className="absolute -top-[4.75rem] left-5 flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-amitel-ink shadow-lg shadow-black/25 sm:left-8 lg:-top-[5.25rem] lg:left-auto lg:right-6">
            <span className="flex size-8 items-center justify-center rounded-full bg-amitel-red text-white"><Wifi size={16} aria-hidden="true" /></span>{page.office}
          </p>

          <div className="relative grid gap-6 lg:grid-cols-[8.5rem_1fr] lg:gap-10 lg:pt-7">
            <span data-hero-fade className="hidden h-11 w-32 items-center justify-center self-start rounded-full bg-white lg:-mt-0.5 lg:flex"><Image src="/images/logo/amitel-wordmark.webp" alt="Amitel" width={1200} height={348} sizes="96px" className="h-auto w-[5.75rem]" /></span>
            <ol className={cn("grid gap-6", stages.length > 3 ? "lg:grid-cols-4 lg:gap-6" : "lg:grid-cols-3 lg:gap-8")}>
              {stages.map((stage, index) => {
                const Icon = icons[index];
                return <li key={stage.title} data-hero-stage className="flex gap-4 lg:block">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-amitel-red bg-amitel-ink"><Icon size={18} aria-hidden="true" /></span>
                  <div className="lg:mt-3">
                    <h3 className="t-h4">{stage.title}</h3>
                    <p className="t-small mt-1 text-white/75">{stage.text}</p>
                  </div>
                </li>;
              })}
            </ol>
          </div>
        </div>}
      </div>
    </Container>
  </section>;
}
