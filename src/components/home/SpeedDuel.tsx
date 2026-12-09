"use client";

import { useRef } from "react";
import { ArrowRight, Check, Minus } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { compareCopy } from "@/data/home";
import { gsap } from "@/lib/gsap";

gsap.registerPlugin(useGSAP);

export function SpeedDuel() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (!root.current) return;
    const fills = root.current.querySelectorAll(".race-fill");
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(fills, { scaleX: 0 }, {
        scaleX: 1, duration: 1.35, ease: "power3.out", stagger: .18,
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
    });
    return () => media.revert();
  }, { scope: root });

  return <section id="compare" ref={root} className="bg-amitel-ink py-16 text-white sm:py-20 lg:py-24">
    <Container>
      <SectionHeader eyebrow={compareCopy.eyebrow} title={compareCopy.title} light action={<p className="max-w-xs text-sm text-slate-400">{compareCopy.caption}</p>} />
      <div className="mt-10 grid items-stretch gap-6 lg:mt-12 lg:grid-cols-2">
        {compareCopy.lanes.map((lane) => <div key={lane.name} className={`rounded-2xl border p-5 sm:p-7 ${lane.tone === "red" ? "border-amitel-red/50 bg-[linear-gradient(135deg,rgba(229,25,36,.12),rgba(255,255,255,.03))] shadow-[0_0_45px_rgba(229,25,36,.08)]" : "border-white/10 bg-white/[.035]"}`}>
          <div className="flex items-start justify-between gap-4"><div><h3 className="font-display text-xl font-semibold">{lane.name}</h3><p className="mt-1 text-xs text-slate-400">{lane.note}</p></div><span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[.16em] ${lane.tone === "red" ? "bg-amitel-red text-white" : "bg-white/10 text-slate-300"}`}>{lane.tone === "red" ? compareCopy.dedicated : compareCopy.shared}</span></div>
          <div className="mt-7 grid gap-4">
            {[{ label: compareCopy.download, value: lane.download }, { label: compareCopy.upload, value: lane.upload }].map((bar) => <div key={bar.label} className="grid grid-cols-[5rem_1fr] items-center gap-3">
              <span className="text-xs text-slate-400">{bar.label}</span>
              <div className="h-3 overflow-hidden rounded-full bg-white/10"><div className={`race-fill ${lane.tone === "red" ? "bg-gradient-to-r from-amitel-red to-rose-300 shadow-[0_0_20px_rgba(229,25,36,.55)]" : "bg-gradient-to-r from-slate-400 to-slate-200"} ${lane.tone === "muted" && bar.label === "Upload" ? "unstable-bar" : ""} h-full origin-left rounded-full`} style={{ width: `${bar.value}%` }} /></div>
            </div>)}
          </div>
        </div>)}
      </div>
      <div className="mt-14 overflow-hidden rounded-2xl border border-white/10 lg:mt-16">
        <div className="hidden grid-cols-3 bg-white/[.06] px-6 py-4 text-xs font-bold uppercase tracking-[.14em] text-slate-400 sm:grid"><span>{compareCopy.feature}</span><span>{compareCopy.broadbandLabel}</span><span className="text-red-300">{compareCopy.amitelLabel}</span></div>
        <div className="hidden sm:block">
          {compareCopy.table.map((row) => <div key={row.feature} className="grid grid-cols-3 items-center border-t border-white/10 px-6 py-4 text-sm"><span className="font-semibold text-slate-200">{row.feature}</span><span className="text-slate-400">{row.broadband}</span><span className="font-semibold text-white">{row.amitel}</span></div>)}
        </div>
        <div className="grid gap-3 p-3 sm:hidden">
          {compareCopy.table.map((row) => <div key={row.feature} className="rounded-xl border border-white/10 bg-white/[.035] p-4"><h3 className="font-semibold">{row.feature}</h3><div className="mt-3 grid grid-cols-2 gap-3 text-xs"><p className="text-slate-400"><Minus className="mb-1 size-3" aria-hidden="true"/>{row.broadband}</p><p className="text-slate-200"><Check className="mb-1 size-3 text-red-300" aria-hidden="true"/>{row.amitel}</p></div></div>)}
        </div>
      </div>
      <div className="mt-9 flex justify-center"><Button href="#feasibility">Get a Free Consultation<ArrowRight size={16} aria-hidden="true" /></Button></div>
    </Container>
  </section>;
}


