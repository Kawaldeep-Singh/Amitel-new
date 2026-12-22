"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Activity, ArrowRight, ChevronRight, Clock, Laptop, LayoutDashboard, Monitor, Phone, Printer, ShieldCheck, Signal, Smartphone, Smile, Tablet, TrendingUp, Users, Wifi, Zap } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Container } from "@/components/ui/Container";
import { clientConnect } from "@/data/client";
import { contact } from "@/data/home";
import { gsap } from "@/lib/gsap";
import { routes } from "@/lib/routes";
import { SvcSteps, SvcTiles, SvcWhat, SvcWhy } from "@/components/services/ServiceSections";
import { wifiBenefits, wifiPage, wifiServices, wifiWhat, wifiWhy } from "@/data/services";

/* Managed Office Wi-Fi page (V1), in the order of the client brief. Copy lives in src/data/services.ts. */

/* One icon per line of "Benefits of Managed Wi-Fi", in order. */
export const wifiBenefitIcons = [Wifi, LayoutDashboard, Users, Activity, ShieldCheck, Zap, TrendingUp, Clock, Smile, Signal];

gsap.registerPlugin(useGSAP);

/* Devices around the access point: icon, then where it sits in the square (percent from the left and from the top). */
const devices = [
  { Icon: Laptop, x: 14, y: 22 },
  { Icon: Smartphone, x: 88, y: 30 },
  { Icon: Monitor, x: 50, y: 3 },
  { Icon: Printer, x: 84, y: 80 },
  { Icon: Tablet, x: 12, y: 74 },
];

/** Text on the left; on the right the access point in the middle of its signal rings, with the office's devices connected around it. */
export function WifiHero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .fromTo(q("[data-hero-line]"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.1 }, 0.1)
        .fromTo(q("[data-hero-fade]"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.3)
        .fromTo(q("[data-hero-office]"), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1.2, ease: "back.out(1.6)" }, 0.3)
        .fromTo(q("[data-wifi-line]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, stagger: 0.1, ease: "power2.out" }, 0.9)
        .fromTo(q("[data-hero-stage]"), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: "back.out(2)" }, 1.1);
    });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} className="svc-hero relative isolate overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white to-amitel-bg text-amitel-ink">
    {/* Backdrop: dotted grid fading out, a soft red glow behind the rings */}
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(7_13_24/.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
    <div aria-hidden="true" className="absolute -right-40 top-1/2 -z-10 size-[46rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(229_25_36/.13),transparent)]" />

    <Container className="grid items-center gap-10 pb-12 pt-8 sm:pt-10 lg:grid-cols-12 lg:gap-8 lg:pb-16">
      <div className="lg:col-span-6">
        <nav aria-label="Breadcrumb" data-hero-fade>
          <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <li><Link href={routes.home} className="transition-colors hover:text-amitel-red">Home</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li aria-current="page" className="text-amitel-ink">{wifiPage.label}</li>
          </ol>
        </nav>
        <h1 data-hero-line className="t-title mt-8 [&_em]:block lg:mt-10"><AccentTitle title={wifiPage.title} accent={wifiPage.accent} /></h1>
        <h2 data-hero-fade className="t-h3 mt-5 flex items-center gap-3"><span aria-hidden="true" className="h-1 w-10 shrink-0 rounded-full bg-amitel-red" />{wifiPage.subtitle}</h2>
        <p data-hero-fade className="t-lead mt-5 max-w-xl text-slate-600">{wifiPage.text}</p>
        <div data-hero-fade className="mt-8 flex flex-wrap gap-3">
          <a href="#feasibility" className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-amitel-red px-7 text-base font-semibold text-white transition-colors hover:bg-amitel-red-dark">{clientConnect.title}<ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></a>
          <a href={contact.phoneHref} className="inline-flex h-14 items-center gap-2.5 rounded-full border border-slate-300 bg-white px-6 text-base font-semibold transition-colors hover:border-amitel-ink"><Phone size={16} aria-hidden="true" />{contact.phoneDisplay}</a>
        </div>
      </div>

      <div aria-hidden="true" className="lg:col-span-6">
        <div className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-md lg:ml-auto lg:mr-0 lg:max-w-[34rem]">
          {/* Fixed rings, then the signal spreading over them */}
          {[100, 72, 44].map((size) => <span key={size} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-200" style={{ width: `${size}%`, height: `${size}%` }} />)}
          {[0, 1.2, 2.4].map((delay) => <span key={delay} className="wifi-ring absolute inset-0 rounded-full border-2 border-amitel-red/50" style={{ animationDelay: `${delay}s` }} />)}

          {/* Signal from the access point to each device */}
          <svg viewBox="0 0 100 100" fill="none" className="absolute inset-0 size-full">
            {devices.map(({ x, y }) => <line key={`${x}-${y}`} data-wifi-line pathLength={1} x1="50" y1="50" x2={x} y2={y} stroke="#e51924" strokeOpacity=".45" strokeWidth="1.5" strokeDasharray="1" vectorEffect="non-scaling-stroke" />)}
          </svg>

          {/* The access point */}
          <div data-hero-office className="absolute left-1/2 top-1/2 size-[42%] -translate-x-1/2 -translate-y-1/2">
            <div className="relative size-full overflow-hidden rounded-full border-[6px] border-white bg-amitel-ink shadow-[0_30px_60px_-20px_rgba(7,13,24,.45)]">
              <Image src={wifiWhat.image} alt="" fill preload sizes="(max-width: 1023px) 45vw, 240px" className="object-cover" />
            </div>
            <span className="absolute -bottom-2 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-amitel-red text-white shadow-lg sm:size-14"><Wifi size={22} /></span>
          </div>

          {/* Connected devices */}
          {devices.map(({ Icon, x, y }) => <span key={`${x}-${y}`} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
            <span data-hero-stage className="relative flex size-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-amitel-ink shadow-[0_14px_30px_-14px_rgba(7,13,24,.4)] sm:size-16">
              <Icon strokeWidth={1.6} className="size-5 sm:size-7" />
              <span className="absolute -right-1 -top-1 flex size-3.5"><span className="ping-soft absolute inline-flex size-full rounded-full bg-emerald-400 opacity-70" /><span className="relative inline-flex size-3.5 rounded-full border-2 border-white bg-emerald-500" /></span>
            </span>
          </span>)}
        </div>
      </div>
    </Container>
  </section>;
}

export function WifiWhat() {
  return <SvcWhat data={wifiWhat} flip />;
}

export function WifiBenefits() {
  return <SvcTiles data={wifiBenefits} icons={wifiBenefitIcons} />;
}

export function WifiServices() {
  return <SvcSteps data={wifiServices} />;
}

export function WifiWhy() {
  return <SvcWhy data={wifiWhy} columns={1} />;
}
