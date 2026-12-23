import type { ReactNode } from "react";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { cn } from "@/lib/utils";

export function SectionHeader({ eyebrow, title, accent, description, action, light = false, centered = false, oneLine = false, className }: { eyebrow?: string; title: string; accent?: string; description?: string; action?: ReactNode; light?: boolean; centered?: boolean; oneLine?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-end justify-between gap-6 max-lg:justify-center", className)}>
      <div className={cn("max-w-3xl", oneLine && "lg:max-w-none", centered ? "mx-auto text-center" : "max-lg:mx-auto max-lg:text-center lg:text-left")}>
        {eyebrow && <p className={cn("t-label mb-3", light ? "text-red-300" : "text-amitel-red")}>{eyebrow}</p>}
        <h2 className={cn("t-h2", oneLine && "lg:whitespace-nowrap", light ? "text-white" : "text-amitel-ink")}><AccentTitle title={title} accent={accent} light={light} /></h2>
        {description && <p className={cn("t-lead mt-4 max-w-2xl", centered ? "mx-auto" : "max-lg:mx-auto", light ? "text-slate-300" : "text-slate-600")}>{description}</p>}
      </div>
      {action && <div className="hidden shrink-0 lg:block">{action}</div>}
    </div>
  );
}
