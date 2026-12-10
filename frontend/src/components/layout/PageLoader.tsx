"use client";

import { useRef } from "react";

import { Logo } from "@/components/ui/Logo";
import { getLenis } from "@/lib/scroll";
import { gsap, LOADER_DONE_EVENT, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const STORAGE_KEY = "aysha:loader-seen";

/**
 * Inline script that decides before first paint whether the loader should play
 * (first visit only), so returning visitors never see a flash.
 */
export const loaderBootScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var seen=localStorage.getItem('${STORAGE_KEY}');var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!seen&&!reduce&&location.pathname!=='/contact'){d.dataset.loader='pending';}else{d.dataset.loader='done';}}catch(e){document.documentElement.dataset.loader='done';}})();`;

interface PageLoaderProps {
  phrases: string[];
}

/** First-visit intro: logo strokes draw on, phrases slide through, then columns sweep away. */
export function PageLoader({ phrases }: PageLoaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const left = phrases.slice(0, 2);
  const right = phrases.slice(2, 4);

  useGSAP(
    () => {
      const root = document.documentElement;
      const finish = () => {
        root.dataset.loader = "revealing";
        window.dispatchEvent(new Event(LOADER_DONE_EVENT));
      };

      if (root.dataset.loader !== "pending" || !ref.current) return;
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* storage unavailable */
      }

      if (prefersReducedMotion()) {
        finish();
        root.dataset.loader = "done";
        return;
      }

      const wrap = ref.current;
      const paths = wrap.querySelectorAll<SVGPathElement>("[data-logo-path]");
      const texts = wrap.querySelectorAll("[data-loader-text]");
      const columns = wrap.querySelectorAll("[data-loader-column]");
      const lines = wrap.querySelectorAll("[data-loader-line]");

      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });
      gsap.set(texts, { yPercent: 110 });
      getLenis()?.stop();

      gsap
        .timeline({
          onComplete: () => {
            getLenis()?.start();
            root.dataset.loader = "done";
          },
        })
        .to(paths, { strokeDashoffset: 0, duration: 1, ease: "power2.out", stagger: 0.08 })
        .to(texts, { yPercent: 0, duration: 0.8, ease: "power3.out", stagger: 0.2 }, 0.1)
        .to(
          paths,
          {
            strokeDashoffset: (_, target: SVGPathElement) => -target.getTotalLength(),
            duration: 0.8,
            ease: "power2.in",
            stagger: 0.08,
          },
          1.3,
        )
        .to(texts, { yPercent: -110, duration: 0.7, ease: "power3.in", stagger: 0.1 }, 1.8)
        .add(finish, 2.3)
        .to(lines, { yPercent: -100, duration: 0.8, ease: "aysha", stagger: { each: 0.06, from: "end" } }, 2.3)
        .to(columns, { yPercent: -100, duration: 0.8, ease: "aysha", stagger: { each: 0.06, from: "end" } }, 2.3);
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      data-loader-root=""
      aria-hidden="true"
      className="fixed inset-0 z-(--z-loader) overflow-clip text-midnight"
    >
      <div className="absolute inset-0 flex">
        {Array.from({ length: 5 }, (_, index) => (
          <span key={index} data-loader-column="" className="h-full flex-1 bg-plaster" />
        ))}
      </div>
      <div className="absolute inset-0 flex justify-between">
        {Array.from({ length: 9 }, (_, index) => (
          <span key={index} data-loader-line="" className="h-full w-px bg-sand/15" />
        ))}
      </div>
      <div className="absolute top-1/2 left-1/2 z-[2] w-[50vw] -translate-x-1/2 -translate-y-1/2 sm:w-[30vw] md:w-[24vw] lg:w-[14vw]">
        <Logo drawable />
      </div>
      <div className="absolute inset-0 flex items-center justify-between px-10 max-md:flex-col max-md:justify-center max-md:gap-[40vw]">
        <div className="flex flex-col">
          {left.map((phrase) => (
            <span key={phrase} className="mask-reveal">
              <span data-loader-text="" className="block type-caption whitespace-nowrap">
                {phrase}
              </span>
            </span>
          ))}
        </div>
        <div className="flex flex-col text-right">
          {right.map((phrase) => (
            <span key={phrase} className="mask-reveal">
              <span data-loader-text="" className="block type-caption whitespace-nowrap">
                {phrase}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
