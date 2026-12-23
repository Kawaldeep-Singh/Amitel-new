"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getActiveLenis, setActiveLenis } from "@/lib/smoothScroll";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const firstPath = useRef(true);
  const fromHistory = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false });
    setActiveLenis(lenis);
    const raf = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      setActiveLenis(null);
      lenis.destroy();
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
