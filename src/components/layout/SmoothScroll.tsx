"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { getActiveLenis, setActiveLenis } from "@/lib/smoothScroll";

/* The first sign that the visitor is about to scroll with a wheel or the keyboard. */
const wakeEvents = ["wheel", "keydown", "pointerdown"] as const;

export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const firstPath = useRef(true);
  const fromHistory = useRef(false);

  /*
   * Smooth wheel scrolling is loaded only when it is about to be used, so it costs nothing while the page loads.
   * Touch screens keep their own scrolling (Lenis does not smooth touch), so they never load it.
   */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;
    let cancelled = false;
    let stop: (() => void) | undefined;

    const start = async () => {
      wakeEvents.forEach((name) => window.removeEventListener(name, start));
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([import("lenis"), import("@/lib/gsap")]);
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false });
      setActiveLenis(lenis);
      const raf = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      stop = () => {
        gsap.ticker.remove(raf);
        setActiveLenis(null);
        lenis.destroy();
      };
    };

    wakeEvents.forEach((name) => window.addEventListener(name, start, { passive: true }));
    return () => {
      cancelled = true;
      wakeEvents.forEach((name) => window.removeEventListener(name, start));
      stop?.();
    };
  }, []);

  /* Back and forward keep the browser's own scroll position. */
  useEffect(() => {
    const onPop = () => { fromHistory.current = true; };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  /*
   * A new page always opens at the top. Next only scrolls when no part of the new page is in view,
   * so a footer link could land on the next page's footer; Lenis could also pull the old position back.
   */
  useEffect(() => {
    if (firstPath.current) { firstPath.current = false; return; }
    if (fromHistory.current) { fromHistory.current = false; return; }
    if (window.location.hash) return;
    const lenis = getActiveLenis();
    lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return children;
}
