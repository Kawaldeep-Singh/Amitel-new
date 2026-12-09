"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export function useTilt(maxRotation = 8) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useRef(false);
  const rotateX = useRef<((value: number) => void) | null>(null);
  const rotateY = useRef<((value: number) => void) | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const coarse = window.matchMedia("(pointer: coarse)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      enabled.current = !coarse.matches && !reduced.matches;
      if (!enabled.current) gsap.set(element, { rotationX: 0, rotationY: 0 });
    };
    update();
    coarse.addEventListener("change", update);
    reduced.addEventListener("change", update);
    gsap.set(element, { transformPerspective: 900, transformStyle: "preserve-3d" });
    rotateX.current = gsap.quickTo(element, "rotationX", { duration: 0.45, ease: "power2.out" });
    rotateY.current = gsap.quickTo(element, "rotationY", { duration: 0.45, ease: "power2.out" });
    return () => {
      coarse.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
      gsap.set(element, { clearProps: "transform" });
    };
  }, []);

  return {
    ref,
    onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
      if (!enabled.current) return;
      const box = event.currentTarget.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      rotateX.current?.((0.5 - y) * maxRotation * 2);
      rotateY.current?.((x - 0.5) * maxRotation * 2);
      event.currentTarget.style.setProperty("--gx", `${x * 100}%`);
      event.currentTarget.style.setProperty("--gy", `${y * 100}%`);
    },
    onPointerLeave() {
      rotateX.current?.(0);
      rotateY.current?.(0);
    },
  };
}
