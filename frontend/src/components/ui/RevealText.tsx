"use client";

import { type ElementType, type ReactNode, useRef } from "react";

import { gsap, prefersReducedMotion, ScrollTrigger, SplitText, useGSAP, whenLoaderDone } from "@/lib/gsap";

interface RevealTextProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  onLoad?: boolean;
  delay?: number;
  id?: string;
}

/** Line-by-line masked text reveal (SplitText), triggered on scroll or after the loader. */
export function RevealText({ as: Tag = "p", children, className, onLoad = false, delay = 0, id }: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      if (prefersReducedMotion()) {
        gsap.set(el, { visibility: "visible" });
        return;
      }

      let split: SplitText | null = null;
      let cleanupLoader: (() => void) | undefined;

      const run = () => {
        split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "reveal-line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 0.9,
              ease: "aysha",
              stagger: 0.08,
              delay,
              scrollTrigger: onLoad ? undefined : { trigger: el, start: "top 90%", once: true },
            }),
        });
        gsap.set(el, { visibility: "visible" });
      };

      document.fonts.ready.then(() => {
        if (onLoad) cleanupLoader = whenLoaderDone(run);
        else run();
        ScrollTrigger.refresh();
      });

      return () => {
        cleanupLoader?.();
        split?.revert();
      };
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} data-reveal="text" className={className}>
      {children}
    </Tag>
  );
}
