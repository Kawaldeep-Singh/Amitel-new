"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { v2Compare } from "@/data/v2";
import { gsap } from "@/lib/gsap";
import { SectionLabel, SplitReveal, motionOkQuery } from "@/components/v2/primitives";

gsap.registerPlugin(DrawSVGPlugin);

const W = 600;
const H = 260;
const TOP = 20;
const point = (value: number, index: number, count: number) => ({ x: (index / (count - 1)) * W, y: TOP + (1 - value / 100) * (H - TOP - 10) });

function smoothPath(values: number[]) {
  const points = values.map((value, index) => point(value, index, values.length));
  return points.reduce((d, p, i) => {
    if (i === 0) return `M${p.x} ${p.y}`;
    const prev = points[i - 1];
    const cx = (prev.x + p.x) / 2;
    return `${d} C${cx} ${prev.y} ${cx} ${p.y} ${p.x} ${p.y}`;
  }, "");
}

const sharedLine = smoothPath(v2Compare.shared);
const dedicatedLine = smoothPath(v2Compare.dedicated);
const sharedArea = `${sharedLine} L${W} ${H} L0 ${H} Z`;

export function V2Compare({ index = "03" }: { index?: string }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-chart]")[0], start: "top 75%", once: true } });
      tl.from(q("[data-grid-line]"), { scaleX: 0, transformOrigin: "left center", duration: 0.8, stagger: 0.05, ease: "power3.out" })
        .from(q("[data-line]"), { drawSVG: "0%", duration: 1.8, stagger: 0.25, ease: "power2.inOut" }, 0.2)
        .from(q("[data-area]"), { autoAlpha: 0, duration: 1.2 }, 1.1)
        .from(q("[data-dip]"), { autoAlpha: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(2)" }, 1.6)
        .from(q("[data-legend]"), { autoAlpha: 0, y: 10, stagger: 0.1, duration: 0.6 }, 0.4);
      gsap.from(q("[data-row]"), { autoAlpha: 0, y: 24, stagger: 0.08, duration: 0.8, ease: "expo.out", scrollTrigger: { trigger: q("[data-table]")[0], start: "top 80%", once: true } });
    });
    return () => mm.revert();
  }, { scope: root });

  const lowest = Math.min(...v2Compare.shared);
  const lowestIndex = v2Compare.shared.indexOf(lowest);
  const dip = point(lowest, lowestIndex, v2Compare.shared.length);

  return <section ref={root} className="bg-v2-ink py-24 text-white sm:py-32">
    <div className="container-x">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SectionLabel index={index} light>{v2Compare.label}</SectionLabel>
          <SplitReveal className="v2-display mt-6 text-[clamp(2.2rem,4.4vw,4.2rem)] font-medium leading-[1] tracking-[-.045em]">{v2Compare.title}</SplitReveal>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/60">{v2Compare.text}</p>
        </div>

        <figure data-chart className="rounded-md border border-white/10 bg-white/[.03] p-5 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[.16em] text-white/50">Speed through a working day</p>
            <div className="flex gap-5 text-xs">
              <span data-legend className="inline-flex items-center gap-2"><span className="h-0.5 w-5 rounded bg-amitel-red" />Amitel dedicated</span>
              <span data-legend className="inline-flex items-center gap-2 text-white/60"><span className="h-0.5 w-5 rounded bg-white/50" />Shared broadband</span>
            </div>
          </div>
          <svg viewBox={`-8 0 ${W + 16} ${H + 30}`} className="mt-6 w-full overflow-visible" role="img" aria-label="Illustrative chart: dedicated line stays at 100% of its speed all day while shared broadband drops to around 45% during working hours">
            <defs>
              <linearGradient id="v2-shared-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".12" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
            </defs>
            {[100, 75, 50, 25].map((value) => { const y = point(value, 0, 2).y; return <g key={value}>
              <line data-grid-line x1="0" x2={W} y1={y} y2={y} stroke="#fff" strokeOpacity=".08" />
              <text x={W + 6} y={y + 4} fill="#fff" fillOpacity=".35" fontSize="11" className="font-mono">{value}%</text>
            </g>; })}
            <path data-area d={sharedArea} fill="url(#v2-shared-fill)" />
            <path data-line d={sharedLine} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeDasharray="0" />
            <path data-line d={dedicatedLine} fill="none" stroke="#e51924" strokeWidth="3" strokeLinecap="round" />
            <g data-dip>
              <circle cx={dip.x} cy={dip.y} r="6" fill="#0b0f17" stroke="#fff" strokeWidth="2" />
              <text x={dip.x} y={dip.y + 26} textAnchor="middle" fill="#fff" fillOpacity=".7" fontSize="12">{lowest}% at {v2Compare.hours[lowestIndex]}</text>
            </g>
            {v2Compare.hours.map((hour, index) => <text key={hour} x={point(0, index, v2Compare.hours.length).x} y={H + 24} textAnchor={index === 0 ? "start" : index === v2Compare.hours.length - 1 ? "end" : "middle"} fill="#fff" fillOpacity=".4" fontSize="11" className="font-mono">{hour}</text>)}
          </svg>
          <figcaption className="mt-4 text-xs text-white/40">{v2Compare.caption}</figcaption>
        </figure>
      </div>

      <ul className="mt-16 grid gap-3 sm:hidden">
        {v2Compare.rows.map((row) => <li key={row.feature} className="rounded-md border border-white/10 p-4">
          <p className="font-mono text-[10px] uppercase tracking-[.16em] text-white/45">{row.feature}</p>
          <p className="v2-display mt-2 text-lg font-medium"><span className="mr-2 inline-block size-2 rounded-full bg-amitel-red align-middle" />{row.amitel}</p>
          <p className="mt-1 text-sm text-white/45">Broadband: {row.broadband}</p>
        </li>)}
      </ul>

      <div data-table className="mt-20 hidden sm:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Shared broadband compared with an Amitel leased line</caption>
          <thead>
            <tr className="font-mono text-[11px] uppercase tracking-[.16em] text-white/45">
              <th scope="col" className="border-b border-white/15 py-4 pr-4 font-medium"> </th>
              <th scope="col" className="border-b border-white/15 py-4 pr-4 font-medium">Shared broadband</th>
              <th scope="col" className="border-b border-white/15 py-4 font-medium text-white">Amitel leased line</th>
            </tr>
          </thead>
          <tbody>
            {v2Compare.rows.map((row) => <tr key={row.feature} data-row className="group">
              <th scope="row" className="border-b border-white/10 py-5 pr-4 text-sm font-medium text-white/55">{row.feature}</th>
              <td className="border-b border-white/10 py-5 pr-4 text-base text-white/50">{row.broadband}</td>
              <td className="v2-display border-b border-white/10 py-5 text-lg font-medium sm:text-xl"><span className="mr-3 inline-block size-2 rounded-full bg-amitel-red align-middle" />{row.amitel}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </div>
  </section>;
}
