import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function setActiveLenis(instance: Lenis | null) {
  activeLenis = instance;
}

export function scrollWithLenis(target: string, options: { offset?: number } = {}) {
  if (activeLenis) {
    activeLenis.scrollTo(target, { offset: options.offset ?? 0 });
    return;
  }

  const element = document.querySelector<HTMLElement>(target);
  element?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
