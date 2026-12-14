"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowDown, ArrowRight, ArrowUp, MapPin, Phone } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Container } from "@/components/ui/Container";
import { contact, RESPONSE_TIME, UPTIME_SLA } from "@/data/home";
import { clientHero } from "@/data/client";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollWithLenis } from "@/lib/smoothScroll";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

/* ---------- Network map geometry (viewBox 600 x 520, north up, roughly to scale) ---------- */

type Point = { x: number; y: number };
type City = Point & { name: string; labelX: number; labelY: number; anchor: "start" | "middle" | "end" };

const CORE: Point = { x: 372, y: 262 };
const CITIES: City[] = [
  { name: "Delhi", x: 238, y: 176, labelX: 224, labelY: 160, anchor: "end" },
  { name: "Ghaziabad", x: 474, y: 146, labelX: 490, labelY: 138, anchor: "start" },
  { name: "Greater Noida", x: 486, y: 394, labelX: 500, labelY: 420, anchor: "start" },
  { name: "Faridabad", x: 300, y: 432, labelX: 300, labelY: 466, anchor: "middle" },
  { name: "Gurugram", x: 116, y: 336, labelX: 102, labelY: 366, anchor: "start" },
];

function curve(a: Point, b: Point, bend: number) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const cx = mx - dy * bend;
  const cy = my + dx * bend;
  return `M${a.x} ${a.y} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`;
}

const LINKS = CITIES.map((city, index) => curve(CORE, city, index % 2 === 0 ? 0.18 : -0.18));
const RING = CITIES.map((city, index) => curve(city, CITIES[(index + 1) % CITIES.length], -0.12));

/* ---------- Stats ---------- */

function parseStat(value: string) {
  const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(value);
  if (!match) return null;
  const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
  return { to: Number(match[1]), decimals, suffix: match[2] };
}

const responseShort = RESPONSE_TIME.replace(/\bminutes?\b/, "min");
const STATS = [
  { value: "10 Gbps", label: "Symmetric speeds" },
  { value: "24/7", label: "Engineer support" },
  { value: responseShort, label: "Feasibility reply" },
];

const uptimePercent = Number.parseFloat(UPTIME_SLA);

export function HeroNetwork() {
  const root = useRef<HTMLElement>(null);
  const [pincode, setPincode] = useState("");
  const [pincodeError, setPincodeError] = useState("");

  useGSAP(() => {
    const section = root.current;
    if (!section) return;
    const q = gsap.utils.selector(section);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      /* Intro choreography */
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .fromTo(q("[data-hero-line]"), { autoAlpha: 0, yPercent: 108 }, { autoAlpha: 1, yPercent: 0, duration: 1.15, stagger: 0.09 }, 0.1)
        .fromTo(q("[data-hero-fade]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.5)
        .fromTo(q("[data-hero-panel-inner]"), { autoAlpha: 0, scale: 0.94, y: 32 }, { autoAlpha: 1, scale: 1, y: 0, duration: 1.4 }, 0.2)
        .from(q(".hero-ring"), { autoAlpha: 0, duration: 1.2, stagger: 0.05, ease: "power2.out" }, 0.7)
        .from(q(".hero-link"), { drawSVG: "0%", duration: 1.3, stagger: 0.1, ease: "power3.inOut" }, 0.7)
        .from(q(".hero-node"), { scale: 0, transformOrigin: "50% 50%", duration: 0.7, stagger: 0.08, ease: "back.out(2.4)" }, 1.0)
        .from(q(".hero-label"), { autoAlpha: 0, y: 6, duration: 0.6, stagger: 0.06, ease: "power2.out" }, 1.2)
        .fromTo(q("[data-hero-card]"), { autoAlpha: 0, y: 28, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.1, stagger: 0.16 }, 1.15)
        .from(q("[data-hero-bar]"), { scaleX: 0, transformOrigin: "left center", duration: 1.3, stagger: 0.12, ease: "power3.out" }, 1.45);

      /* Count-up stats */
      const counters = q("[data-count]") as HTMLElement[];
      const originals = counters.map((element) => element.textContent);
      counters.forEach((element) => {
        const stat = parseStat(element.dataset.count ?? "");
        if (!stat) return;
        const state = { value: 0 };
        const render = () => { element.textContent = `${state.value.toFixed(stat.decimals)}${stat.suffix}`; };
        render();
        intro.to(state, { value: stat.to, duration: 1.8, ease: "power2.out", onUpdate: render }, 0.9);
      });

      /* Ambient loops: data streaks both ways along every fiber, pulsing nodes */
      const loops = gsap.timeline();
      (q(".hero-comet") as unknown as SVGPathElement[]).forEach((path, index) => {
        const inbound = path.dataset.dir === "in";
        loops.fromTo(path,
          { attr: { "stroke-dashoffset": inbound ? -100 : 16 } },
          { attr: { "stroke-dashoffset": inbound ? 16 : -100 }, duration: 2.1 + (index % 3) * 0.35, ease: "power1.inOut", repeat: -1, repeatDelay: 0.9 + (index % 4) * 0.45 },
          1.8 + index * 0.27);
      });
      (q(".hero-pulse") as unknown as SVGCircleElement[]).forEach((ring, index) => {
        loops.fromTo(ring,
          { scale: 0.6, autoAlpha: 0.75, transformOrigin: "50% 50%" },
          { scale: 2.8, autoAlpha: 0, duration: 2.6, ease: "power2.out", repeat: -1 },
          1.4 + index * 0.45);
      });
      const visibility = ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => { if (self.isActive) loops.resume(); else loops.pause(); },
      });

      /* Scroll depth */
      gsap.to(q("[data-hero-panel]"), { yPercent: -7, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.6 } });
      gsap.to(q("[data-hero-copy]"), { y: -48, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.6 } });

      return () => {
        visibility.kill();
        counters.forEach((element, index) => { element.textContent = originals[index]; });
      };
    });

    /* Pointer parallax, desktop only */
    mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const layers = (q("[data-depth]") as HTMLElement[]).map((element) => ({
        depth: Number(element.dataset.depth),
        x: gsap.quickTo(element, "x", { duration: 1, ease: "power3" }),
        y: gsap.quickTo(element, "y", { duration: 1, ease: "power3" }),
      }));
      const onMove = (event: PointerEvent) => {
        const bounds = section.getBoundingClientRect();
        const nx = (event.clientX - bounds.left) / bounds.width - 0.5;
        const ny = (event.clientY - bounds.top) / bounds.height - 0.5;
        layers.forEach((layer) => { layer.x(nx * layer.depth); layer.y(ny * layer.depth); });
      };
      const onLeave = () => layers.forEach((layer) => { layer.x(0); layer.y(0); });
      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
      return () => {
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => mm.revert();
  }, { scope: root });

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

  return <section id="hero" ref={root} className="hero-net relative isolate overflow-hidden text-white">
    <div aria-hidden="true" className="hero-net-grid pointer-events-none absolute inset-0 -z-10" />
    <div aria-hidden="true" data-depth="40" className="hero-net-glow pointer-events-none absolute -right-40 -top-40 -z-10 size-[44rem] rounded-full" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

    <Container className="grid items-center gap-12 py-14 sm:py-20 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-12 lg:content-center lg:items-start lg:gap-12 lg:py-16">
      {/* Copy */}
      <div data-hero-copy className="relative z-10 lg:col-span-7">
         

        <h1 aria-label={clientHero.h1} className="mt-6 font-display text-[2.4rem] font-semibold leading-[1.06] tracking-[-0.045em] sm:text-[3.4rem] lg:text-[3.3rem] xl:text-[3.9rem]">
          <span aria-hidden="true" className="block overflow-hidden pb-[0.06em]"><span data-hero-line className="block">{clientHero.h1Lines.before}</span></span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.06em]"><span data-hero-line className="block bg-gradient-to-r from-[#ff6b71] via-[#ff3b44] to-amitel-red bg-clip-text text-transparent">{clientHero.h1Lines.accent}</span></span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.1em]"><span data-hero-line className="block text-white/90">{clientHero.h1Lines.after}</span></span>
        </h1>

        <h2 data-hero-fade className="mt-6 max-w-xl text-base font-normal leading-relaxed text-white/65 sm:text-lg">{clientHero.h2}</h2>

        <form data-hero-fade noValidate onSubmit={submitPincode} className="mt-9 max-w-xl">
          <div className={`hero-pin flex flex-col gap-2 rounded-2xl border bg-white/[.05] p-2 backdrop-blur transition-colors sm:flex-row sm:items-center ${pincodeError ? "border-red-400/70" : "border-white/12 focus-within:border-white/30"}`}>
            <label htmlFor="hero-pincode" className="flex min-w-0 flex-1 items-center gap-3 px-3">
              <MapPin size={18} aria-hidden="true" className="shrink-0 text-white/50" />
              <span className="sr-only">Office pincode</span>
              <input
                id="hero-pincode"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                pattern="[0-9]{6}"
                maxLength={6}
                value={pincode}
                onChange={(event) => { setPincode(event.target.value.replace(/\D/g, "")); if (pincodeError) setPincodeError(""); }}
                aria-invalid={pincodeError ? "true" : "false"}
                aria-describedby={pincodeError ? "hero-pincode-error" : "hero-pincode-hint"}
                placeholder="Enter your office pincode"
                className="h-12 w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-white/40 focus-visible:outline-none"
              />
            </label>
            <button type="submit" className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-amitel-red px-5 text-sm font-semibold text-white shadow-[0_10px_40px_-8px_rgba(229,25,36,.7)] transition hover:bg-[#f0202b] focus-visible:outline-white">
              Check feasibility<ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
          {pincodeError
            ? <p id="hero-pincode-error" role="alert" className="mt-2.5 px-1 text-sm text-red-300">{pincodeError}</p>
            : <p id="hero-pincode-hint" className="mt-2.5 px-1 text-sm text-white/45">Free check. We reply within {RESPONSE_TIME}.</p>}
        </form>

        <div data-hero-fade className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <a href={contact.phoneHref} className="group inline-flex items-center gap-2.5 font-medium text-white/85 transition hover:text-white">
            <span className="flex size-9 items-center justify-center rounded-full border border-white/15 transition group-hover:border-white/40 group-hover:bg-white/5"><Phone size={15} aria-hidden="true" /></span>
            {contact.phoneDisplay}
          </a>
          <a href="#feasibility" className="group inline-flex items-center gap-1.5 font-medium text-white/60 underline-offset-4 transition hover:text-white hover:underline">Get a free quote<ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" /></a>
        </div>

        <dl data-hero-fade className="mt-10 grid max-w-xl grid-cols-3 border-t border-white/10 pt-6">
          {STATS.map((stat, index) => <div key={stat.label} className={`flex flex-col ${index > 0 ? "border-l border-white/10 pl-4 sm:pl-6" : "pr-4"}`}>
            <dt className="text-xs text-white/50 sm:text-sm">{stat.label}</dt>
            <dd className="order-first mb-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl" data-count={parseStat(stat.value) ? stat.value : undefined}>{stat.value}</dd>
          </div>)}
        </dl>
      </div>

      {/* Network visual */}
      <div data-hero-panel className="relative sm:mx-auto sm:w-[88%] lg:col-span-5 lg:mt-6 lg:w-full">
        <div data-hero-panel-inner className="hero-panel relative aspect-[600/520] w-full overflow-hidden rounded-[2rem] border border-white/10">
          <div aria-hidden="true" className="hero-panel-dots absolute inset-0" />
          <div className="absolute inset-x-5 top-5 z-10 flex items-center justify-between text-[11px] font-medium uppercase tracking-[.18em] text-white/45 sm:inset-x-7 sm:top-6">
            <span>Delhi NCR fiber footprint</span>
          </div>

          <div data-depth="12" className="absolute inset-0">
            <svg viewBox="0 0 600 520" className="absolute inset-0 h-full w-full" role="img" aria-label="Map of Amitel's fiber network linking its Noida core to Delhi, Ghaziabad, Greater Noida, Faridabad and Gurugram">
              <defs>
                <radialGradient id="hero-core-glow">
                  <stop offset="0" stopColor="#e51924" stopOpacity=".38" />
                  <stop offset="1" stopColor="#e51924" stopOpacity="0" />
                </radialGradient>
                <filter id="hero-blur-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="2.6" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>

              <circle cx={CORE.x} cy={CORE.y} r="170" fill="url(#hero-core-glow)" />
              <path d="M200 40 C 260 150, 330 200, 360 300 S 420 470, 470 520" fill="none" stroke="#5b8def" strokeOpacity=".07" strokeWidth="7" strokeLinecap="round" />

              {RING.map((d) => <path key={d} d={d} className="hero-ring" fill="none" stroke="#fff" strokeOpacity=".14" strokeWidth="1" strokeDasharray="2 6" />)}
              {LINKS.map((d) => <path key={d} d={d} className="hero-link" fill="none" stroke="#e51924" strokeOpacity=".55" strokeWidth="1.6" />)}
              {LINKS.map((d) => <path key={`out-${d}`} d={d} data-dir="out" className="hero-comet" pathLength={100} fill="none" stroke="#ff5a61" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="14 200" strokeDashoffset="16" filter="url(#hero-blur-glow)" />)}
              {LINKS.map((d) => <path key={`in-${d}`} d={d} data-dir="in" className="hero-comet" pathLength={100} fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="10 200" strokeDashoffset="16" filter="url(#hero-blur-glow)" />)}

              {CITIES.map((city) => <g key={city.name}>
                <circle className="hero-pulse" cx={city.x} cy={city.y} r="9" fill="none" stroke="#ff5a61" strokeOpacity=".6" />
                <g className="hero-node">
                  <circle cx={city.x} cy={city.y} r="9" fill="#070d18" stroke="#fff" strokeOpacity=".25" />
                  <circle cx={city.x} cy={city.y} r="3.6" fill="#fff" />
                </g>
                <text className="hero-label" x={city.labelX} y={city.labelY} textAnchor={city.anchor} fill="#fff" fillOpacity=".72" fontSize="13" fontWeight="500">{city.name}</text>
              </g>)}

              <circle className="hero-pulse" cx={CORE.x} cy={CORE.y} r="14" fill="none" stroke="#e51924" strokeOpacity=".9" />
              <circle className="hero-pulse" cx={CORE.x} cy={CORE.y} r="14" fill="none" stroke="#e51924" strokeOpacity=".9" />
              <g className="hero-node">
                <circle cx={CORE.x} cy={CORE.y} r="15" fill="#e51924" fillOpacity=".18" stroke="#e51924" strokeOpacity=".7" />
                <circle cx={CORE.x} cy={CORE.y} r="7" fill="#e51924" filter="url(#hero-blur-glow)" />
                <circle cx={CORE.x} cy={CORE.y} r="2.6" fill="#fff" />
              </g>
              <text className="hero-label" x={CORE.x + 24} y={CORE.y + 5} fill="#fff" fontSize="14" fontWeight="600">Noida</text>
              <text className="hero-label" x={CORE.x + 24} y={CORE.y + 22} fill="#fff" fillOpacity=".45" fontSize="10.5" letterSpacing="1.4">AMITEL CORE</text>
            </svg>
          </div>
        </div>

        {/* Floating cards: stacked below the map on phones, floating over its corners from sm up */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:contents">
        <div data-depth="-22" className="sm:absolute sm:-bottom-10 sm:-left-8 sm:z-20 sm:w-60 lg:-bottom-32 lg:-left-6 lg:w-52 xl:-bottom-10 xl:-left-8 xl:w-60">
          <div data-hero-card className="hero-glass h-full rounded-2xl p-4 sm:p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-white/50">1 Gbps plan · symmetric</p>
            <div className="mt-3.5 grid gap-3">
              {[{ label: "Download", Icon: ArrowDown }, { label: "Upload", Icon: ArrowUp }].map(({ label, Icon }) => <div key={label}>
                <div className="flex items-center justify-between text-xs text-white/70"><span className="inline-flex items-center gap-1.5"><Icon size={12} aria-hidden="true" />{label}</span><span className="font-mono text-white">1 Gbps</span></div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10"><div data-hero-bar className="h-full w-full rounded-full bg-gradient-to-r from-amitel-red to-[#ff6b71]" /></div>
              </div>)}
            </div>
          </div>
        </div>

        <div data-depth="-32" className="order-first sm:absolute sm:-right-8 sm:-top-10 sm:z-20 sm:w-56 lg:-right-4 lg:-top-20 lg:w-48 xl:-right-8 xl:-top-10 xl:w-56">
          <div data-hero-card className="hero-glass h-full rounded-2xl p-4 sm:p-5">
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl" data-count={UPTIME_SLA}>{UPTIME_SLA}</p>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-300"><span className="size-1.5 rounded-full bg-emerald-400" />SLA</span>
            </div>
            <p className="mt-1 text-xs text-white/55">SLA-backed, monitored 24/7</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div data-hero-bar className="h-full rounded-full bg-emerald-400" style={{ width: `${uptimePercent}%` }} /></div>
          </div>
        </div>
        </div>
      </div>
    </Container>
  </section>;
}
