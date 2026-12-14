import Link from "next/link";

type Variant = "v1" | "v2" | "v3";
const variants: { key: Variant; href: string; label: string }[] = [
  { key: "v1", href: "/v1", label: "V1" },
  { key: "v2", href: "/", label: "V2" },
  /* V3 (the older V2 design at /v3) is hidden for now. Uncomment to show it again. */
  // { key: "v3", href: "/v3", label: "V3" },
];

/** Floating V1 / V2 toggle so the home page designs can be compared side by side. */
export function VariantSwitch({ current }: { current: Variant }) {
  return <nav aria-label="Design variants" className="fixed bottom-5 left-5 z-40 flex items-center gap-1 rounded-full border border-white/10 bg-[#0b0f17]/90 p-1 font-mono text-[11px] font-semibold uppercase tracking-[.14em] shadow-xl backdrop-blur">
    {variants.map(({ key, href, label }) => <Link
      key={key}
      href={href}
      aria-current={current === key ? "page" : undefined}
      className={`rounded-full px-4 py-2 transition-colors ${current === key ? "bg-white text-[#0b0f17]" : "text-white/70 hover:text-white"}`}
    >{label}</Link>)}
  </nav>;
}
