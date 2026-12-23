"use client";

import type { ReactNode } from "react";
import { openQuote } from "@/lib/smoothScroll";

/** A button that opens the Get a Quote pop-up, for pages and parts that are otherwise server components. */
export function QuoteButton({ className, children }: { className?: string; children: ReactNode }) {
  return <button type="button" onClick={() => openQuote()} className={className}>{children}</button>;
}
