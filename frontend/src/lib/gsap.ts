"use client";

import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Observer } from "gsap/Observer";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

let registered = false;

if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(ScrollTrigger, SplitText, Observer, CustomEase, useGSAP);
  CustomEase.create("aysha", "0.625, 0.05, 0, 1");
  gsap.defaults({ ease: "aysha" });
  registered = true;
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Fired once the first-visit loader has finished (or immediately when it is skipped). */
export const LOADER_DONE_EVENT = "aysha:loader-done";

export function whenLoaderDone(callback: () => void): () => void {
  if (typeof document === "undefined") return () => {};
  if (document.documentElement.dataset.loader !== "pending") {
    callback();
    return () => {};
  }
  const handler = () => callback();
  window.addEventListener(LOADER_DONE_EVENT, handler, { once: true });
  return () => window.removeEventListener(LOADER_DONE_EVENT, handler);
}

export { gsap, Observer, ScrollTrigger, SplitText, useGSAP };
