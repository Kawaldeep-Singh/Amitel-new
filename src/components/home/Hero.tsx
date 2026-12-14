"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";
import { ArrowDown, ArrowRight, ArrowUp, MapPin, Phone } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroVideo } from "@/components/home/HeroVideo";
import { getRecommendedPlanForEmployees, heroCoverageCities, heroRotatingWords, plansCopy, RESPONSE_TIME, UPTIME_SLA } from "@/data/home";
import { gsap } from "@/lib/gsap";
import { scrollWithLenis } from "@/lib/smoothScroll";

gsap.registerPlugin(useGSAP);

const RING_RADIUS = 36;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const wordWindow = useRef<HTMLSpanElement>(null);
  const wordNodes = useRef<(HTMLSpanElement | null)[]>([]);
  const measureNodes = useRef<(HTMLSpanElement | null)[]>([]);
  const ring = useRef<SVGCircleElement>(null);
  const planLabel = useRef<HTMLSpanElement>(null);
  const pointerFrame = useRef<number | null>(null);
  const pendingPointer = useRef<{ element: HTMLElement; x: number; y: number } | null>(null);
  const currentWord = useRef(0);
  const [employees, setEmployees] = useState(50);
  const [pincode, setPincode] = useState("");
  const [pincodeError, setPincodeError] = useState("");
  const [animatedBorder, setAnimatedBorder] = useState(false);
  const recommendedPlan = getRecommendedPlanForEmployees(employees);
  const uptime = Number.parseFloat(UPTIME_SLA);
  const uptimeRingOffset = RING_CIRCUMFERENCE * (1 - uptime / 100);

  useEffect(() => {
    const borderCheck = requestAnimationFrame(() => setAnimatedBorder(typeof CSS !== "undefined" && "registerProperty" in CSS));
    return () => {
      cancelAnimationFrame(borderCheck);
      if (pointerFrame.current !== null) cancelAnimationFrame(pointerFrame.current);
    };
  }, []);

  const onSpotlightPointerMove = useCallback((event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    pendingPointer.current = { element, x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    if (pointerFrame.current !== null) return;
    pointerFrame.current = requestAnimationFrame(() => {
      const pointer = pendingPointer.current;
      if (pointer) {
        pointer.element.style.setProperty("--mx", `${pointer.x}px`);
        pointer.element.style.setProperty("--my", `${pointer.y}px`);
      }
      pointerFrame.current = null;
    });
  }, []);

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const tiles = root.current?.querySelectorAll<HTMLElement>(".hero-tile");
      if (tiles) gsap.from(tiles, { opacity: 0, y: 20, duration: 0.6, stagger: 0.07, ease: "power2.out" });

      const bars = root.current?.querySelectorAll<HTMLElement>(".hero-speed-fill");
      if (bars?.length) gsap.fromTo(bars, { scaleX: 0, transformOrigin: "left center" }, {
        scaleX: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: { trigger: root.current?.querySelector("[data-speed-tile]"), start: "top 85%", once: true },
      });

      if (ring.current) gsap.fromTo(ring.current, { strokeDashoffset: RING_CIRCUMFERENCE }, {
        strokeDashoffset: uptimeRingOffset,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: { trigger: ring.current, start: "top 85%", once: true },
      });
    });
    return () => motion.revert();
  }, { scope: root });

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      let interval: number | undefined;
      let timeline: gsap.core.Timeline | undefined;
      let cancelled = false;

      const measureWords = () => {
        const widths = measureNodes.current.map((node) => node?.offsetWidth ?? 0);
        if (cancelled || !wordWindow.current || widths.some((width) => width <= 0)) return widths;
        gsap.set(wordWindow.current, { width: widths[currentWord.current] });
        return widths;
      };

      const start = () => {
        if (cancelled || !wordWindow.current) return;
        const widths = measureWords();
        const words = wordNodes.current.filter((node): node is HTMLSpanElement => node !== null);
        gsap.set(words, { position: "absolute", left: 0, top: 0, autoAlpha: 0, yPercent: 110 });
        gsap.set(words[currentWord.current], { autoAlpha: 1, yPercent: 0 });
        const animateNextWord = () => {
          const nextIndex = (currentWord.current + 1) % heroRotatingWords.length;
          const current = words[currentWord.current];
          const next = words[nextIndex];
          if (!current || !next || !wordWindow.current) return;
          timeline?.kill();
          timeline = gsap.timeline();
          timeline.set(next, { autoAlpha: 1, yPercent: 110 });
          timeline.to(current, { autoAlpha: 0, yPercent: -110, duration: 0.5, ease: "power3.inOut" }, 0);
          timeline.to(next, { autoAlpha: 1, yPercent: 0, duration: 0.5, ease: "power3.inOut" }, 0);
          timeline.to(wordWindow.current, { width: widths[nextIndex], duration: 0.5, ease: "power3.inOut" }, 0);
          currentWord.current = nextIndex;
        };
        interval = window.setInterval(animateNextWord, 2400);
        window.addEventListener("resize", measureWords);
      };

      void (document.fonts?.ready ?? Promise.resolve()).then(start);
      return () => {
        cancelled = true;
        if (interval !== undefined) window.clearInterval(interval);
        timeline?.kill();
        window.removeEventListener("resize", measureWords);
      };
    });
    return () => motion.revert();
  }, { scope: root });

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      if (planLabel.current) gsap.fromTo(planLabel.current, { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.25, ease: "power2.out" });
    });
    return () => motion.revert();
  }, { scope: root, dependencies: [recommendedPlan.bandwidth], revertOnUpdate: true });

  const submitPincode = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(pincode)) {
      setPincodeError("Enter a valid 6-digit pincode.");
      return;
    }
    setPincodeError("");
    window.dispatchEvent(new CustomEvent("amitel:prefill", { detail: { pincode } }));
    scrollWithLenis("#feasibility", { offset: -96 });
  };

  const showPlans = () => {
    window.dispatchEvent(new CustomEvent("amitel:plan", { detail: { employees } }));
  };

  const rangeStyle = { "--range-progress": `${((employees - plansCopy.rangeMin) / (plansCopy.rangeMax - plansCopy.rangeMin)) * 100}%` } as React.CSSProperties;
  const ringStyle = { "--uptime-ring-end": uptimeRingOffset } as React.CSSProperties;

  return <section id="hero" ref={root} className="hero-bento-shell relative isolate overflow-hidden bg-white pt-8 pb-16 lg:pt-12 lg:pb-20">
    <Container className="hero-bento-grid relative z-10 grid grid-cols-12 gap-4 lg:gap-6">
      <article data-hero-tile="a" onPointerMove={onSpotlightPointerMove} className="hero-tile hero-spotlight col-span-12 row-span-1 flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white to-amitel-bg p-6 shadow-sm transition-shadow hover:shadow-lg sm:p-8 lg:col-span-7 lg:row-span-2 lg:p-10">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm"><span className="relative size-2 rounded-full bg-emerald-500"><span className="ping-soft absolute inset-0 rounded-full bg-emerald-400" /></span>Delhi NCR&apos;s dedicated internet partner</div>
          <h1 className="hero-title-type mt-5 max-w-xl font-display text-4xl font-bold leading-[1.1] tracking-tight text-amitel-navy lg:text-5xl">
            <span className="sr-only">Dedicated internet built for your offices, clinics, schools, factories, startups and stores</span>
            <span aria-hidden="true" className="block">Dedicated internet<br />built for your<br /><span ref={wordWindow} className="hero-word-window relative inline-block h-[1.12em] overflow-hidden align-[-0.12em] text-amitel-red">{heroRotatingWords.map((word, index) => <span key={word} ref={(node) => { wordNodes.current[index] = node; }} className={index === 0 ? "relative inline-block whitespace-nowrap" : "invisible absolute left-0 top-0 whitespace-nowrap"}>{word}</span>)}<svg viewBox="0 0 180 14" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-0.5 left-0 h-[.16em] w-full overflow-visible text-amitel-red" aria-hidden="true"><path d="M3 9 C42 4, 81 13, 121 7 S158 5, 177 8" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></svg></span></span>
          </h1>
          <div aria-hidden="true" className="hero-word-measure pointer-events-none absolute -left-[9999px] top-0 whitespace-nowrap">{heroRotatingWords.map((word, index) => <span key={word} ref={(node) => { measureNodes.current[index] = node; }} className="hero-title-type inline-block whitespace-nowrap font-display text-4xl font-bold leading-[1.1] tracking-tight lg:text-5xl">{word}</span>)}</div>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 lg:text-lg">Symmetric dedicated bandwidth, SLA-backed uptime and 24/7 support for businesses across Delhi NCR.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Button href="#feasibility">Get a Free Quote</Button><Button href="tel:+917678209090" variant="secondary"><Phone size={16} aria-hidden="true" />Call +91  76782 09090</Button></div>
        </div>
        <div className="hero-city-mask relative z-10 mt-8 overflow-hidden border-t border-slate-200/80 pt-4">
          <div className="hero-city-track w-max text-xs font-medium text-slate-500">
            {[false, true].map((duplicate) => <div key={String(duplicate)} aria-hidden={duplicate} className="hero-city-copy flex shrink-0 items-center gap-5">{heroCoverageCities.map((city) => <span key={city} className="inline-flex shrink-0 items-center gap-1.5"><MapPin size={13} aria-hidden="true" />{city}</span>)}</div>)}
          </div>
        </div>
      </article>

      <article data-hero-tile="b" className={`hero-tile hero-video-frame col-span-12 row-span-1 aspect-[16/9] min-w-0 overflow-hidden p-[2px] shadow-sm transition-shadow hover:shadow-lg md:aspect-[16/9] lg:col-span-5 lg:row-span-2 lg:aspect-auto ${animatedBorder ? "hero-video-frame-animated" : ""}`} aria-label="Amitel network video">
        <div className="hero-video-inner relative h-full w-full overflow-hidden rounded-[calc(1.5rem-2px)]">
          <HeroVideo />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="pointer-events-none absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-xs font-medium text-slate-800 backdrop-blur"><span className="relative size-2 rounded-full bg-emerald-500"><span className="ping-soft absolute inset-0 rounded-full bg-emerald-400" /></span>Live network · Delhi NCR</div>
          <div className="pointer-events-none absolute bottom-4 left-4 z-20 rounded-full bg-white/80 px-3 py-2 text-xs font-medium text-slate-800 backdrop-blur">Dedicated fiber · Symmetric</div>
        </div>
      </article>

      <article data-hero-tile="c" data-speed-tile onPointerMove={onSpotlightPointerMove} className="hero-tile hero-spotlight col-span-6 min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg lg:col-span-3">
        <div className="relative z-10">
          <h2 className="sr-only">Same speed both ways</h2>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Symmetric speeds</p>
          <div className="mt-4 grid gap-3">
            <div><div className="flex items-center justify-between text-xs font-medium text-slate-600"><span>Download</span><ArrowDown size={14} aria-hidden="true" /></div><div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="hero-speed-fill h-full w-full origin-left rounded-full bg-gradient-to-r from-amitel-red to-red-400" /></div></div>
            <div><div className="flex items-center justify-between text-xs font-medium text-slate-600"><span>Upload</span><ArrowUp size={14} aria-hidden="true" /></div><div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="hero-speed-fill h-full w-full origin-left rounded-full bg-gradient-to-r from-amitel-red to-red-400" /></div></div>
          </div>
          <p className="mt-4 font-display text-2xl font-bold tracking-tight text-amitel-navy sm:text-3xl">Up to 10 Gbps</p>
          <p className="mt-1 text-xs text-slate-500">Same speed up and down</p>
        </div>
      </article>

      <article data-hero-tile="d" onPointerMove={onSpotlightPointerMove} className="hero-tile hero-spotlight col-span-6 min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg lg:col-span-3">
        <div className="relative z-10 flex h-full flex-col">
          <label htmlFor="hero-employee-range" className="text-xs font-semibold uppercase tracking-wider text-slate-500">Find your plan</label>
          <input id="hero-employee-range" type="range" min={plansCopy.rangeMin} max={plansCopy.rangeMax} step={5} value={employees} style={rangeStyle} aria-label="Number of employees" aria-valuetext={`${employees} employees`} onChange={(event) => setEmployees(Number(event.target.value))} className="hero-range mt-5 w-full cursor-pointer" />
          <p aria-live="polite" className="mt-3 text-xs text-slate-500">{employees} employees · recommended</p>
          <p className="mt-1 font-display text-2xl font-bold tracking-tight text-amitel-navy"><span ref={planLabel} className="inline-block">{recommendedPlan.bandwidth}</span></p>
          <a href="#plans" onClick={showPlans} className="mt-auto inline-flex w-fit items-center gap-1 pt-3 text-xs font-semibold text-amitel-red hover:text-amitel-red-dark">See plans <ArrowRight size={13} aria-hidden="true" /></a>
        </div>
      </article>

      <article data-hero-tile="e" onPointerMove={onSpotlightPointerMove} className="hero-tile hero-spotlight col-span-6 min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg lg:col-span-3">
        <div className="relative z-10 flex h-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
          <svg viewBox="0 0 88 88" className="size-[88px] shrink-0 -rotate-90" role="img" aria-label={`${UPTIME_SLA} uptime SLA`}>
            <circle cx="44" cy="44" r={RING_RADIUS} fill="none" stroke="#f1f5f9" strokeWidth="7" />
            <circle ref={ring} cx="44" cy="44" r={RING_RADIUS} fill="none" stroke="#e51924" strokeWidth="7" strokeLinecap="round" strokeDasharray={RING_CIRCUMFERENCE} strokeDashoffset={RING_CIRCUMFERENCE} style={ringStyle} className="hero-uptime-progress" />
            <text x="44" y="49" textAnchor="middle" transform="rotate(90 44 44)" className="fill-amitel-navy font-mono text-[15px] font-bold">{UPTIME_SLA}</text>
          </svg>
          <div className="min-w-0"><p className="text-sm font-semibold text-amitel-navy">Uptime SLA</p><p className="mt-1 text-xs leading-5 text-slate-500">SLA-backed, 24/7 support</p></div>
        </div>
      </article>

      <article data-hero-tile="f" className="hero-tile relative col-span-12 min-w-0 overflow-hidden rounded-2xl bg-amitel-red p-5 text-white shadow-sm transition-shadow hover:shadow-lg md:col-span-6 lg:col-span-3">
        <svg aria-hidden="true" viewBox="0 0 320 180" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full opacity-10"><path d="M-10 135 C50 45 100 220 165 105 S275 10 330 70 M-20 160 C40 70 95 245 165 130 S280 35 340 95 M-30 185 C30 95 90 270 165 155 S285 60 350 120" fill="none" stroke="white" strokeWidth="2" /></svg>
        <div className="relative z-10">
          <h2 className="text-lg font-semibold">Check feasibility</h2>
          <p className="mt-1 text-xs text-white/80">Free check in {RESPONSE_TIME}</p>
          <form noValidate onSubmit={submitPincode} className="mt-4 grid gap-2">
            <label htmlFor="hero-pincode" className="sr-only">Enter your pincode</label>
            <input id="hero-pincode" type="text" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={pincode} onChange={(event) => { setPincode(event.target.value); if (pincodeError) setPincodeError(""); }} aria-label="Enter your pincode" aria-invalid={pincodeError ? "true" : "false"} placeholder="Enter your pincode" className="h-11 w-full rounded-xl bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-white/70" />
            <Button type="submit" variant="secondary" className="h-11 min-h-11 w-full rounded-xl bg-white px-4 py-2 text-sm text-amitel-red hover:bg-red-50">Check</Button>
            {pincodeError && <p role="alert" className="text-xs text-white/90">{pincodeError}</p>}
          </form>
        </div>
      </article>
    </Container>
  </section>;
}
