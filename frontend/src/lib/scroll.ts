import type Lenis from "lenis";

let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis(): Lenis | null {
  return instance;
}

/** Smoothly scrolls to the element with the given id. Returns false when it is not on the page. */
export function scrollToId(id: string): boolean {
  const target = document.getElementById(id);
  if (!target) return false;
  const lenis = instance;
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.2, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
  } else {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }
  return true;
}
