import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function setActiveLenis(instance: Lenis | null) {
  activeLenis = instance;
}

export function getActiveLenis() {
  return activeLenis;
}

export function scrollWithLenis(target: string, options: { offset?: number } = {}) {
  /* Next keeps the previous page hidden in the document, so the same id can exist twice: take the visible one. */
  const matches = Array.from(document.querySelectorAll<HTMLElement>(target));
  const element = matches.find((match) => match.getClientRects().length > 0) ?? matches[0];
  if (!element) return;

  if (activeLenis) {
    activeLenis.scrollTo(element, { offset: options.offset ?? 0 });
    return;
  }

  element.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

/** Opens the "Get a Quote" pop-up from anywhere (the pop-up lives once in the root layout). */
export function openQuote(product?: string, bandwidth?: string) {
  window.dispatchEvent(new CustomEvent("amitel:quote", { detail: { product, bandwidth } }));
}
