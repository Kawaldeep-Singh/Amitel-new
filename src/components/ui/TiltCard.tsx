"use client";

import type { HTMLAttributes } from "react";
import { useTilt } from "@/hooks/useTilt";
import { cn } from "@/lib/utils";

export function TiltCard({ className, children, maxRotation = 8, ...props }: HTMLAttributes<HTMLDivElement> & { maxRotation?: number }) {
  const { ref, onPointerMove, onPointerLeave } = useTilt(maxRotation);
  return (
    <div ref={ref} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} className={cn("iso-tilt relative isolate rounded-2xl shadow-sm", className)} {...props}>
      {children}
      <div aria-hidden="true" className="iso-glare pointer-events-none absolute inset-0 rounded-[inherit]" />
    </div>
  );
}
