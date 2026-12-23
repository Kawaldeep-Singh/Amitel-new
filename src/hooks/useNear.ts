"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * True once the element comes within one screen of the viewport, and stays true.
 * Scroll animations wait for it, so sections far down the page cost nothing while the page loads.
 */
export function useNear(ref: RefObject<Element | null>, rootMargin = "100% 0px") {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || near) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) setNear(true);
    }, { rootMargin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, near, rootMargin]);
  return near;
}
