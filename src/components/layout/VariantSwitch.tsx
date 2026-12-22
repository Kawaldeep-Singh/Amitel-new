import { routes, v1Routes, v2Routes } from "@/lib/routes";

type Variant = "v1" | "v2" | "v3";
type Page = "home" | "about";
const variants: { key: Variant; href: Record<Page, string>; label: string }[] = [
  { key: "v1", href: { home: v1Routes.home, about: v1Routes.about }, label: "V1" },
  { key: "v2", href: { home: v2Routes.home, about: routes.about }, label: "V2" },
  /* V3 (the older V2 design at /v3) is hidden for now. Uncomment to show it again. */
  // { key: "v3", href: { home: "/v3", about: routes.about }, label: "V3" },
];

/** Floating V1 / V2 toggle: shows the same page in the other design. Plain links on purpose: a full page load starts at the top and replays the hero intro. */
export function VariantSwitch({ current, page = "home" }: { current: Variant; page?: Page }) {
  return <nav aria-label="Design variants" className="fixed bottom-5 left-5 z-40 flex items-center gap-1 rounded-full border border-white/10 bg-[#0b0f17]/90 p-1 font-mono text-[11px] font-semibold uppercase tracking-[.14em] shadow-xl backdrop-blur">
    {variants.map(({ key, href, label }) => <a
      key={key}
      href={href[page]}
      aria-current={current === key ? "page" : undefined}
      className={`rounded-full px-4 py-2 transition-colors ${current === key ? "bg-white text-[#0b0f17]" : "text-white/70 hover:text-white"}`}
    >{label}</a>)}
  </nav>;
}
