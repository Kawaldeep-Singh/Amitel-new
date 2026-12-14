"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowRight, Phone } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { contact } from "@/data/home";
import { v2Hero } from "@/data/v2";
import { clientCommitment, clientConnect, clientHero } from "@/data/client";
import { gsap } from "@/lib/gsap";
import { scrollWithLenis } from "@/lib/smoothScroll";
import { motionOkQuery } from "@/components/v2/primitives";

/** clientOnly: split hero with only the client-supplied copy and a photo on the right (used on /v3). */
export function V2Hero({ clientOnly = false }: { clientOnly?: boolean }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const section = root.current;
    if (!section) return;
    const q = gsap.utils.selector(section);
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .fromTo(q("[data-v2-kicker]"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.06 }, 0)
        .fromTo(q("[data-v2-line]"), { autoAlpha: 0, yPercent: 110 }, { autoAlpha: 1, yPercent: 0, duration: 1.3, stagger: 0.1 }, 0.1)
        .fromTo(q("[data-v2-fade]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.55)
        .fromTo(q("[data-v2-spec]"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07 }, 0.7)
        .fromTo(q("[data-v2-frame]"), { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 1.6 }, 0.5);

      /* Signature move: the framed photo opens to full bleed as you scroll. */
      const media = q("[data-v2-media]")[0];
      if (media) {
        /* Split hero (/v3): photo wipes up, the inset photo and chip follow, then a gentle parallax. */
        gsap.fromTo(media, { clipPath: "inset(100% 0% 0% 0% round 16px)" }, { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1.5, ease: "expo.inOut", delay: 0.35 });
        gsap.fromTo(q("[data-v2-media] img"), { scale: 1.25 }, { scale: 1, duration: 2, ease: "expo.out", delay: 0.45 });
        gsap.fromTo(q("[data-v2-float]"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.12, ease: "expo.out", delay: 1.1 });
        gsap.to(q("[data-v2-float]"), { yPercent: -30, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.6 } });
      }
      const frame = q("[data-v2-clip]")[0];
      if (!frame) return;
      const image = q("[data-v2-clip] img")[0];
      gsap.fromTo(frame, { clipPath: "inset(0% 5% 0% 5% round 14px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 0px)",
        ease: "none",
        scrollTrigger: { trigger: frame, start: "top 85%", end: "top 15%", scrub: 0.6 },
      });
      if (image) gsap.fromTo(image, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.6 } });
      gsap.to(q("[data-v2-caption]"), { yPercent: -60, ease: "none", scrollTrigger: { trigger: frame, start: "top 60%", end: "bottom top", scrub: 0.6 } });
    });
    return () => mm.revert();
  }, { scope: root });

  const goToContact = () => scrollWithLenis("#v2-contact", { offset: -80 });

  if (clientOnly) return <section ref={root} id="hero" className="v2-hero relative isolate overflow-hidden bg-v2-paper pb-20 pt-15 text-v2-ink lg:pb-28">
    {/* Decoration only: a dot grid that fades out toward the text, and a soft red glow behind the photo. */}
    <div aria-hidden="true" className="v2-hero-dots pointer-events-none absolute inset-y-0 right-0 -z-10 w-full lg:w-[62%]" />
    <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-40 -z-10 size-[32rem] rounded-full bg-amitel-red/[.06] blur-3xl" />
    <div className="container-x">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h1 aria-label={clientHero.h1} className="v2-display v2-t-hero">
            <span aria-hidden="true" className="block overflow-hidden pb-[.06em]"><span data-v2-line className="block">{clientHero.h1Lines.before}</span></span>
            <span aria-hidden="true" className="block overflow-hidden pb-[.08em]"><span data-v2-line className="block"><em className="v2-serif pr-[.06em] font-normal italic tracking-[-.02em] text-amitel-red">{clientHero.h1Lines.accent}</em></span></span>
            <span aria-hidden="true" className="block overflow-hidden pb-[.06em]"><span data-v2-line className="block">{clientHero.h1Lines.after}</span></span>
          </h1>
          <h2 data-v2-fade className="mt-8 max-w-xl v2-t-lead font-normal text-v2-ink/70">{clientHero.h2}</h2>
          <div data-v2-fade className="mt-9 flex flex-wrap items-center gap-3">
            <button type="button" onClick={goToContact} className="v2-btn group inline-flex h-14 items-center gap-3 rounded-full bg-v2-ink pl-6 pr-2 text-sm font-semibold text-white transition-colors hover:bg-amitel-red">
              {clientConnect.title}
              <span className="flex size-10 items-center justify-center rounded-full bg-white text-v2-ink transition-transform duration-300 group-hover:rotate-[-45deg]"><ArrowRight size={16} aria-hidden="true" /></span>
            </button>
            <a href={contact.phoneHref} className="inline-flex h-14 items-center gap-2.5 rounded-full border border-v2-ink/15 px-6 text-sm font-semibold transition-colors hover:border-v2-ink"><Phone size={16} aria-hidden="true" />{contact.phoneDisplay}</a>
          </div>
        </div>

        <div data-v2-frame className="relative lg:col-span-5">
          <span aria-hidden="true" className="absolute -right-24 -top-24 -z-0 size-[28rem] rounded-full bg-amitel-red/10 blur-3xl" />
          <svg aria-hidden="true" viewBox="0 0 200 200" className="v2-hero-ring pointer-events-none absolute -bottom-16 -right-16 hidden size-48 text-amitel-red/40 sm:block lg:-right-20">
            <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 6" />
            <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeOpacity=".5" strokeWidth="1" />
            <circle cx="100" cy="4" r="4" fill="#e51924" />
          </svg>
          <div data-v2-media className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-v2-ink/5 shadow-[0_40px_80px_-30px_rgba(11,15,23,.45)] sm:aspect-[16/10] lg:aspect-[4/3]">
            <Image src={v2Hero.image} alt={v2Hero.imageAlt} fill priority sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-v2-ink/40 via-transparent to-transparent" />
          </div>
          <div data-v2-float className="absolute -bottom-8 -left-4 hidden w-[42%] overflow-hidden rounded-xl border-4 border-v2-paper shadow-2xl sm:block lg:-left-12">
            <div className="relative aspect-[4/3]">
              <Image src="/images/journey/fiber-real.jpg" alt="Fiber optic cables connected to a network switch" fill sizes="20vw" className="object-cover" />
            </div>
          </div>
          <div data-v2-float className="absolute -top-5 right-4 flex items-center gap-3 rounded-full border border-white/60 bg-white/85 py-2 pl-2 pr-5 shadow-xl backdrop-blur sm:right-6 lg:-right-4">
            <span className="flex size-10 items-center justify-center rounded-full bg-amitel-red font-mono text-[11px] font-semibold text-white">{clientCommitment.stats[0].value}</span>
            <span className="text-sm font-semibold">{clientCommitment.stats[0].label}</span>
          </div>
        </div>
      </div>
    </div>

    <button type="button" aria-label="Scroll down" onClick={() => scrollWithLenis("#commitment", { offset: -80 })} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-v2-ink/40 transition-colors hover:text-amitel-red lg:block">
      <span aria-hidden="true" className="flex h-10 w-6 justify-center rounded-full border-2 border-current pt-2"><span className="v2-scroll-dot block size-1.5 rounded-full bg-current" /></span>
    </button>
  </section>;

  return <section ref={root} id="hero" className="v2-hero relative bg-v2-paper pb-10 pt-15 text-v2-ink lg:pb-16">
    <div className="container-x">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-v2-line pb-5 v2-t-label text-v2-ink/55">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {v2Hero.kicker.map((item, index) => <span key={item} data-v2-kicker className="inline-flex items-center gap-3">{index > 0 && <span aria-hidden="true" className="text-amitel-red">/</span>}{item}</span>)}
        </p>
        <p data-v2-kicker className="hidden items-center gap-2 sm:inline-flex"><span className="size-1.5 rounded-full bg-amitel-red" />24/7 support desk</p>
      </div>

      <h1 aria-label={clientHero.h1} className="v2-display mt-10 v2-t-hero sm:mt-14">
        <span aria-hidden="true" className="block overflow-hidden pb-[.06em]"><span data-v2-line className="block">{clientHero.h1Lines.before}</span></span>
        <span aria-hidden="true" className="block overflow-hidden pb-[.08em]"><span data-v2-line className="block"><em className="v2-serif pr-[.06em] font-normal italic tracking-[-.02em] text-amitel-red">{clientHero.h1Lines.accent}</em></span></span>
        <span aria-hidden="true" className="block overflow-hidden pb-[.06em]"><span data-v2-line className="block">{clientHero.h1Lines.after}</span></span>
      </h1>

      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <h2 data-v2-fade className="max-w-xl v2-t-lead font-normal text-v2-ink/70">{clientHero.h2}</h2>
          <div data-v2-fade className="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" onClick={goToContact} className="v2-btn group inline-flex h-14 items-center gap-3 rounded-full bg-v2-ink pl-6 pr-2 text-sm font-semibold text-white transition-colors hover:bg-amitel-red">
              {v2Hero.primary}
              <span className="flex size-10 items-center justify-center rounded-full bg-white text-v2-ink transition-transform duration-300 group-hover:rotate-[-45deg]"><ArrowRight size={16} aria-hidden="true" /></span>
            </button>
            <a href={contact.phoneHref} className="inline-flex h-14 items-center gap-2.5 rounded-full border border-v2-ink/15 px-6 text-sm font-semibold transition-colors hover:border-v2-ink"><Phone size={16} aria-hidden="true" />{v2Hero.secondary}</a>
          </div>
        </div>
        <dl className="grid grid-cols-2 border-t border-v2-line lg:col-span-5 lg:col-start-8">
          {v2Hero.specs.map((spec, index) => <div key={spec.label} data-v2-spec className={`border-b border-v2-line py-4 ${index % 2 === 0 ? "pr-4" : "border-l pl-4 sm:pl-6"}`}>
            <dt className="v2-t-label text-v2-ink/50">{spec.label}</dt>
            <dd className="v2-display mt-1.5 v2-t-h4">{spec.value}</dd>
          </div>)}
        </dl>
      </div>
    </div>

    <div data-v2-frame className="mt-12 lg:mt-16">
      <div data-v2-clip className="relative h-[62vh] min-h-[22rem] w-full overflow-hidden sm:h-[78vh]">
        <Image src={v2Hero.image} alt={v2Hero.imageAlt} fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-v2-ink/55 via-transparent to-transparent" />
        <div data-v2-caption className="container-x absolute inset-x-0 bottom-8 flex flex-wrap items-end justify-between gap-4 text-white sm:bottom-12">
          <p className="v2-display v2-t-h3 max-w-md">A dedicated fiber path from your desk to the internet.</p>
          <button type="button" onClick={() => scrollWithLenis("#commitment", { offset: -80 })} className="inline-flex items-center gap-2 v2-t-label text-white/80 transition-colors hover:text-white">Scroll to explore<ArrowDownRight size={14} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  </section>;
}
