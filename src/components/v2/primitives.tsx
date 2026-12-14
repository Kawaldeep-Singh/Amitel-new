"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, SplitText);

export const reduceMotionQuery = "(prefers-reduced-motion: reduce)";
export const motionOkQuery = "(prefers-reduced-motion: no-preference)";

/** Mono section label: "(03) — Solutions" with a hairline. */
export function SectionLabel({ index, children, light = false, className }: { index: string; children?: ReactNode; light?: boolean; className?: string }) {
  return <p className={cn("flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.18em]", light ? "text-white/55" : "text-v2-ink/55", className)}>
    <span className={light ? "text-white" : "text-v2-ink"}>({index})</span>
    <span aria-hidden="true" className={cn("h-px w-8", light ? "bg-white/30" : "bg-v2-ink/25")} />
    {children}
  </p>;
}

/** Heading whose lines rise out of a mask when scrolled into view. */
export function SplitReveal({ as: Tag = "h2", className, children, delay = 0, immediate = false }: { as?: ElementType; className?: string; children: ReactNode; delay?: number; immediate?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const element = ref.current;
    if (!element) return;
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      const split = SplitText.create(element, {
        type: "lines",
        mask: "lines",
        linesClass: "v2-line",
        autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, {
          yPercent: 115,
          duration: 1.15,
          ease: "expo.out",
          stagger: 0.09,
          delay,
          ...(immediate ? {} : { scrollTrigger: { trigger: element, start: "top 88%", once: true } }),
        }),
      });
      return () => split.revert();
    });
    return () => mm.revert();
  }, { scope: ref });
  return <Tag ref={ref} className={cn("v2-split", className)}>{children}</Tag>;
}

/** Photo that unveils with a clip-path wipe and settles from a slight zoom. */
export function ClipImage({ src, alt, className, sizes, priority = false, imageClassName }: { src: string; alt: string; className?: string; sizes: string; priority?: boolean; imageClassName?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const element = ref.current;
    if (!element) return;
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      const image = element.querySelector("img");
      const tl = gsap.timeline({ scrollTrigger: { trigger: element, start: "top 85%", once: true } });
      tl.fromTo(element, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" });
      if (image) tl.fromTo(image, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0.15);
    });
    return () => mm.revert();
  }, { scope: ref });
  return <div ref={ref} className={cn("relative overflow-hidden bg-v2-ink/5", className)}>
    <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", imageClassName)} />
  </div>;
}
