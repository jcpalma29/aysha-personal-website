"use client";

import { type ReactNode, useRef, useSyncExternalStore } from "react";

import { HoverUnderline } from "@/components/ui/UnderlineLabel";
import { getLenis } from "@/lib/scroll";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/** Footer content rises out from beneath the page as it scrolls into view. */
export function FooterParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;
      const inner = ref.current.querySelector("[data-footer-inner]");
      const shade = ref.current.querySelector("[data-footer-shade]");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "clamp(top bottom)", end: "clamp(top top)", scrub: true },
      });
      if (inner) tl.from(inner, { yPercent: -25, ease: "none" });
      if (shade) tl.from(shade, { opacity: 0.5, ease: "none" }, "<");
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative overflow-hidden">
      {children}
    </div>
  );
}

export function BackToTop({ label }: { label: string }) {
  const onClick = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 1.2, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
    else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };
  return (
    <button type="button" onClick={onClick} className="group type-micro uppercase">
      <HoverUnderline>{label}</HoverUnderline>
    </button>
  );
}

const noopSubscribe = () => () => {};

/** Rendered on the client only: the current date is not allowed during prerendering. */
export function CurrentYear() {
  const year = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return <span>{year}</span>;
}
