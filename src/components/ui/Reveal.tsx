"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * One observer for every Reveal on the page. Its first report says where each block is: a block already on
 * screen stays as it is, a block below is hidden (reveal-armed) and rises in (reveal-in) when it scrolls into view.
 * The styles are in globals.css; without JavaScript, or with reduced motion, everything simply stays visible.
 */
let observer: IntersectionObserver | null = null;

function watch(element: Element) {
  observer ??= new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        if (target.classList.contains("reveal-armed")) target.classList.add("reveal-in");
        observer?.unobserve(target);
      } else {
        target.classList.add("reveal-armed");
      }
    }
  }, { rootMargin: "0px 0px -12% 0px" });
  observer.observe(element);
  return () => observer?.unobserve(element);
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return watch(root.current);
  }, []);
  return <div ref={root} className={cn("will-reveal", className)} style={delay ? { "--reveal-delay": `${delay}s` } as CSSProperties : undefined}>{children}</div>;
}
