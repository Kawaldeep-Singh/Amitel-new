import Link from "next/link";

/** Floating V1 / V2 toggle so the two home page designs can be compared side by side. */
export function VariantSwitch({ current }: { current: "v1" | "v2" }) {
  const item = (key: "v1" | "v2", href: string, label: string) => <Link
    href={href}
    aria-current={current === key ? "page" : undefined}
    className={`rounded-full px-4 py-2 transition-colors ${current === key ? "bg-white text-[#0b0f17]" : "text-white/70 hover:text-white"}`}
  >{label}</Link>;
  return <nav aria-label="Design variants" className="fixed bottom-5 left-5 z-40 flex items-center gap-1 rounded-full border border-white/10 bg-[#0b0f17]/90 p-1 font-mono text-[11px] font-semibold uppercase tracking-[.14em] shadow-xl backdrop-blur">
    {item("v1", "/", "V1")}
    {item("v2", "/v2", "V2")}
  </nav>;
}
