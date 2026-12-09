"use client";

import { useTilt } from "@/hooks/useTilt";
import { isoBox, isoColors, project } from "@/lib/iso";

const scale = 43;
const buildings = [
  { x: 0.8, y: 0.8, h: 2.1, kind: "navy" },
  { x: 2.3, y: 0.6, h: 1.2, kind: "light" },
  { x: 4.2, y: 0.8, h: 2.8, kind: "light" },
  { x: 0.5, y: 2.6, h: 1.4, kind: "light" },
  { x: 1.8, y: 2.2, h: 2.4, kind: "light" },
  { x: 3.2, y: 2.5, h: 3.5, kind: "red" },
  { x: 5.1, y: 2.5, h: 1.5, kind: "navy" },
  { x: 0.9, y: 4.2, h: 1.8, kind: "light" },
  { x: 2.5, y: 4.1, h: 1.1, kind: "light" },
  { x: 4.2, y: 4.1, h: 2.3, kind: "light" },
  { x: 1.2, y: 5.2, h: 0.9, kind: "light" },
  { x: 5.1, y: 5.0, h: 1.3, kind: "light" },
] as const;

const cities = [
  { name: "Noida HQ", x: 3.55, y: 2.85, label: "left-[48%] top-[30%]", primary: true },
  { name: "Delhi", x: 1.15, y: 1.15, label: "left-[27%] top-[25%]", primary: true },
  { name: "Gurugram", x: 4.55, y: 1.15, label: "left-[71%] top-[28%]", primary: false },
  { name: "Greater Noida", x: 4.5, y: 4.5, label: "left-[70%] top-[70%]", primary: false },
  { name: "Ghaziabad", x: 1.2, y: 4.5, label: "left-[25%] top-[64%]", primary: false },
  { name: "Faridabad", x: 2.1, y: 5.3, label: "left-[46%] top-[80%]", primary: false },
] as const;

export function IsoCityScene() {
  const { ref, onPointerMove, onPointerLeave } = useTilt(4);
  const hq = project(3.55, 2.85, 0, scale);
  return (
    <div ref={ref} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} className="relative mx-auto aspect-[760/560] w-full max-w-[760px] [transform-style:preserve-3d]">
      <div className="absolute inset-0 rounded-[2rem] bg-white/35 shadow-[0_35px_90px_rgba(13,31,61,.09)]" />
      <svg viewBox="0 0 760 560" role="img" aria-label="Isometric illustration of the Amitel network connecting Noida to other Delhi NCR cities" className="relative size-full overflow-visible">
        <defs>
          <filter id="iso-platform-shadow"><feGaussianBlur stdDeviation="15" /></filter>
        </defs>
        <ellipse cx="380" cy="375" rx="250" ry="80" fill="#0d1f3d" opacity=".13" filter="url(#iso-platform-shadow)" />
        <g transform="translate(380 102)">
          <polygon points="-232,156 0,24 232,156 0,288" fill="#dbe3ec" transform="translate(0 16)" />
          <polygon points="-232,156 0,24 232,156 0,288" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
          {Array.from({ length: 7 }, (_, i) => {
            const a = project(i, 0, 0, scale);
            const b = project(i, 6, 0, scale);
            const c = project(0, i, 0, scale);
            const d = project(6, i, 0, scale);
            return <g key={i} stroke="#dbe3ec" strokeWidth="1"><path d={`M${a.px} ${a.py}L${b.px} ${b.py}`} /><path d={`M${c.px} ${c.py}L${d.px} ${d.py}`} /></g>;
          })}
          {cities.slice(1).map((city) => {
            const end = project(city.x, city.y, 0, scale);
            return <path key={city.name} className="iso-fiber" d={`M${hq.px} ${hq.py}L${end.px} ${end.py}`} fill="none" stroke="#e51924" strokeWidth="2.5" strokeLinecap="round" />;
          })}
          {[...buildings].sort((a,b) => (a.x+a.y)-(b.x+b.y)).map((building, i) => {
            const faces = isoBox({ ...building, w: .72, d: .72, s: scale });
            const colors = isoColors[building.kind];
            return <g key={i} stroke="#0d1f3d" strokeOpacity=".12" strokeLinejoin="round">
              <polygon points={faces.left} fill={colors.left} />
              <polygon points={faces.right} fill={colors.right} />
              <polygon points={faces.top} fill={colors.top} />
            </g>;
          })}
          <circle cx={hq.px} cy={hq.py - 3.5 * scale} r="5" fill="#fff" stroke="#e51924" strokeWidth="3" />
        </g>
      </svg>
      {/* REVIEW: confirm service availability for all listed cities before launch. */}
      {cities.map((city) => <span key={city.name} className={`pointer-events-none absolute z-10 -translate-x-1/2 rounded-full border border-white/90 bg-white/90 px-2.5 py-1 text-[10px] font-bold text-amitel-navy shadow-md backdrop-blur-sm sm:text-xs ${city.label} ${city.primary ? "" : "hidden sm:block"}`}><span className="mr-1 inline-block size-1.5 rounded-full bg-amitel-red" />{city.name}</span>)}
      <div className="pointer-events-none absolute bottom-[8%] left-[5%] rounded-2xl border border-white/80 bg-white/90 px-3 py-2 text-xs font-semibold text-amitel-navy shadow-lg backdrop-blur-sm"><span className="mr-2 inline-block size-2 rounded-full bg-emerald-500" />Link status: Online</div>
      <div className="pointer-events-none absolute right-[3%] top-[7%] rounded-2xl border border-white/80 bg-white/90 px-3 py-2 text-xs font-semibold text-amitel-navy shadow-lg backdrop-blur-sm">Symmetric · Up to 10 Gbps</div>
    </div>
  );
}
