import { cn } from "@/lib/utils";

const cutout = { fill: "var(--logo-bg, #fff)" };

/* Dummy client logos: abstract marks drawn in currentColor. Swap for the real logos once the client shares them. */
const marks = [
  <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" style={cutout} /></>,
  <><path d="M2 20 12 3l10 17Z" /></>,
  <><rect x="2" y="2" width="9" height="9" rx="2" /><rect x="13" y="13" width="9" height="9" rx="2" /><rect x="13" y="2" width="9" height="9" rx="4.5" opacity=".45" /></>,
  <><path d="M12 2 22 12 12 22 2 12Z" /><path d="M12 8 16 12 12 16 8 12Z" style={cutout} /></>,
  <><rect x="2" y="4" width="20" height="4" rx="2" /><rect x="2" y="10" width="14" height="4" rx="2" /><rect x="2" y="16" width="8" height="4" rx="2" /></>,
  <><path d="M2 12a10 10 0 0 1 20 0h-6a4 4 0 0 0-8 0Z" /><circle cx="12" cy="18" r="4" /></>,
  <><path d="M4 2h7l9 20h-7Z" /><path d="M2 22 7 11l3 7-2 4Z" opacity=".45" /></>,
  <><circle cx="7" cy="7" r="5" /><circle cx="17" cy="7" r="5" opacity=".45" /><circle cx="12" cy="17" r="5" /></>,
];

export const placeholderLogoCount = marks.length;

/** markOnly: just the symbol, no "Logo 01" wordmark (for small round badges). */
export function PlaceholderLogo({ index, className, markOnly = false }: { index: number; className?: string; markOnly?: boolean }) {
  if (markOnly) return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("size-6 shrink-0", className)}>{marks[index % marks.length]}</svg>;
  return <span className={cn("inline-flex items-center gap-2.5", className)}>
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-7 shrink-0">{marks[index % marks.length]}</svg>
    <span className="text-sm font-bold uppercase tracking-[.14em]">Logo {String((index % marks.length) + 1).padStart(2, "0")}</span>
  </span>;
}
