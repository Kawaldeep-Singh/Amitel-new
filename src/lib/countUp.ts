import { gsap } from "@/lib/gsap";

/* A whole number followed only by non-digits: "100%", "360°", "4+". Values like "24×7" or "1:1" are left alone. */
const countable = /^(\d+)(\D*)$/;

/** data-count attribute for a stat value, or undefined when the value should not count up. */
export function countAttr(value: string) {
  return countable.test(value) ? value : undefined;
}

/**
 * Counts every [data-count] element inside root up from 0 when it scrolls into view.
 * The target is read from the attribute, never from the (possibly mid-animation) text,
 * and the cleanup puts the original value back, so a re-run can never get stuck at 0.
 */
export function countUp(root: Element | null, duration = 1.5) {
  if (!root) return () => {};
  const cleanups = Array.from(root.querySelectorAll<HTMLElement>("[data-count]")).map((element) => {
    const value = element.dataset.count ?? "";
    const match = countable.exec(value);
    if (!match) return () => {};
    const suffix = match[2];
    const state = { value: 0 };
    element.textContent = `0${suffix}`;
    const tween = gsap.to(state, {
      value: Number(match[1]), duration, ease: "power2.out",
      scrollTrigger: { trigger: element, start: "top 90%", once: true },
      onUpdate: () => { element.textContent = `${Math.round(state.value)}${suffix}`; },
      onComplete: () => { element.textContent = value; },
    });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); element.textContent = value; };
  });
  return () => cleanups.forEach((cleanup) => cleanup());
}
