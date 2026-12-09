"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (!root.current) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(root.current, { y: 20, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.75, delay, ease: "power2.out",
        scrollTrigger: { trigger: root.current, start: "top 88%", once: true },
      });
    });
    return () => media.revert();
  }, { scope: root, dependencies: [delay] });
  return <div ref={root} className={cn("will-reveal", className)}>{children}</div>;
}
