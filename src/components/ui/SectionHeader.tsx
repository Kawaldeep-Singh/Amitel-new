import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeader({ eyebrow, title, description, action, light = false, className }: { eyebrow: string; title: string; description?: string; action?: ReactNode; light?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-end justify-between gap-6", className)}>
      <div className="max-w-2xl text-left">
        <p className={cn("mb-3 text-xs font-semibold uppercase tracking-wider", light ? "text-red-300" : "text-amitel-red")}>{eyebrow}</p>
        <h2 className={cn("font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl", light ? "text-white" : "text-amitel-ink")}>{title}</h2>
        {description && <p className={cn("mt-3 max-w-2xl text-base leading-relaxed", light ? "text-slate-300" : "text-slate-600")}>{description}</p>}
      </div>
      {action && <div className="hidden shrink-0 lg:block">{action}</div>}
    </div>
  );
}
