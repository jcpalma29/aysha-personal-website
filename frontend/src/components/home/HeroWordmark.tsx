"use client";

import { useRef } from "react";

import { Logo } from "@/components/ui/Logo";
import { gsap, prefersReducedMotion, useGSAP, whenLoaderDone } from "@/lib/gsap";

/** Oversized wordmark: strokes draw on after the loader and soften away as the hero scrolls out. */
export function HeroWordmark({ siteName }: { siteName: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      const paths = root.querySelectorAll<SVGPathElement>("[data-logo-path]");

      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });

      const stop = whenLoaderDone(() => {
        gsap.to(paths, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", stagger: 0.1, delay: 0.2 });
      });

      gsap.to(root, {
        yPercent: 30,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top 70%", end: "bottom top", scrub: true },
      });

      return stop;
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="w-full will-change-transform" aria-hidden="true">
      <Logo drawable title={siteName} className="w-full" />
    </div>
  );
}
