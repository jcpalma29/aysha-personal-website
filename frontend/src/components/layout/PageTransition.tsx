"use client";

import { type ReactNode, useRef } from "react";

import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

let hasNavigated = false;

/**
 * Column wipe played on client-side navigations (the first load is handled by the loader).
 * Mounted from app/template.tsx so it re-runs for every route change.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const overlay = ref.current;
    if (!overlay) return;
    const columns = overlay.querySelectorAll("[data-transition-column]");

    if (!hasNavigated || prefersReducedMotion()) {
      hasNavigated = true;
      gsap.set(overlay, { autoAlpha: 0 });
      return;
    }

    gsap
      .timeline()
      .set(overlay, { autoAlpha: 1 })
      .fromTo(
        columns,
        { yPercent: 0 },
        { yPercent: -100, duration: 0.8, ease: "aysha", stagger: { each: 0.05, from: "end" } },
      )
      .set(overlay, { autoAlpha: 0 });
  });

  return (
    <>
      <div ref={ref} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-(--z-loader) flex">
        {Array.from({ length: 5 }, (_, index) => (
          <span key={index} data-transition-column="" className="h-full flex-1 bg-midnight" />
        ))}
      </div>
      {children}
    </>
  );
}
