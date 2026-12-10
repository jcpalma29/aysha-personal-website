"use client";

import { useRef } from "react";

import { MediaImage } from "@/components/ui/MediaImage";
import { gsap, Observer, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { StrapiMedia } from "@/lib/strapi/types";

const AUTO_SPEED = 0.6;

/**
 * Infinite, draggable image strip. It drifts slowly on its own and carries momentum
 * from drags. With reduced motion it becomes a plain horizontally scrollable row.
 */
export function ImageMarquee({ images }: { images: StrapiMedia[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      const track = trackRef.current;
      if (!root || !track || prefersReducedMotion()) return;

      root.dataset.animated = "true";
      let half = track.scrollWidth / 2;
      let x = 0;
      let velocity = 0;
      let dragging = false;
      let visible = true;
      const wrap = () => gsap.utils.wrap(-half, 0, x);
      const setX = gsap.quickSetter(track, "x", "px");

      const tick = () => {
        if (!visible) return;
        if (!dragging) {
          velocity *= 0.94;
          x -= AUTO_SPEED + velocity;
        }
        x = wrap();
        setX(x);
      };
      gsap.ticker.add(tick);

      const observer = Observer.create({
        target: root,
        type: "touch,pointer",
        dragMinimum: 4,
        lockAxis: true,
        onPress: () => {
          dragging = true;
          velocity = 0;
          root.dataset.dragging = "true";
        },
        onDrag: (self) => {
          x += self.deltaX;
          velocity = -self.deltaX;
        },
        onRelease: () => {
          dragging = false;
          root.dataset.dragging = "false";
        },
      });

      const visibility = ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          visible = self.isActive;
        },
      });

      const onResize = () => {
        half = track.scrollWidth / 2;
      };
      window.addEventListener("resize", onResize);

      return () => {
        gsap.ticker.remove(tick);
        observer.kill();
        visibility.kill();
        window.removeEventListener("resize", onResize);
      };
    },
    { scope: ref },
  );

  if (!images.length) return null;

  return (
    <div
      ref={ref}
      className="no-scrollbar overflow-x-auto overscroll-x-contain data-[animated=true]:cursor-grab data-[animated=true]:touch-pan-y data-[animated=true]:overflow-hidden data-[dragging=true]:cursor-grabbing"
    >
      <div ref={trackRef} className="flex w-max will-change-transform select-none">
        {[0, 1].map((copy) =>
          images.map((image, index) => (
            <figure
              key={`${copy}-${image.documentId}-${index}`}
              aria-hidden={copy === 1 ? "true" : undefined}
              className="relative mr-(--spacing-gap) aspect-[2/1.9] w-[42vw] shrink-0 overflow-clip md:w-[28vw] lg:w-[20vw]"
            >
              <MediaImage
                media={image}
                alt={copy === 1 ? "" : undefined}
                priority={copy === 0 && index < 3}
                sizes="(min-width: 1024px) 20vw, (min-width: 768px) 28vw, 42vw"
                className="pointer-events-none"
              />
            </figure>
          )),
        )}
      </div>
    </div>
  );
}
