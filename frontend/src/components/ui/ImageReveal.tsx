"use client";

import { useRef } from "react";

import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP, whenLoaderDone } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  columns?: number;
  /** Play immediately after the page loader instead of on scroll. */
  onLoad?: boolean;
  className?: string;
}

/**
 * Column curtain that wipes upward to reveal the image underneath.
 * Columns take the section's surface colour so they read as the page itself.
 */
export function ImageReveal({ columns = 7, onLoad = false, className }: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const overlay = ref.current;
      if (!overlay) return;
      const cols = overlay.querySelectorAll("[data-reveal-col]");

      if (prefersReducedMotion()) {
        gsap.set(cols, { yPercent: -100 });
        return;
      }

      const play = () =>
        gsap.to(cols, { yPercent: -100, duration: 0.8, ease: "aysha", stagger: { each: 0.06, from: "start" } });

      if (onLoad) return whenLoaderDone(() => play());

      ScrollTrigger.create({ trigger: overlay, start: "top 85%", once: true, onEnter: () => play() });
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-image-reveal=""
      className={cn("pointer-events-none absolute inset-0 z-[2] flex overflow-hidden", className)}
    >
      {Array.from({ length: columns }, (_, index) => (
        <span key={index} data-reveal-col="" className="h-full flex-1 bg-surface will-change-transform" />
      ))}
    </div>
  );
}
