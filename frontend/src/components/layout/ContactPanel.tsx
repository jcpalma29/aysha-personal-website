"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { UnderlineLabel } from "@/components/ui/UnderlineLabel";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import type { ContactSettings, GlobalSettings } from "@/lib/strapi/types";
import { toLines, toParagraphs } from "@/lib/utils";

import { Clock } from "./Clock";
import { ContactForm } from "./ContactForm";
import { useContactPanel } from "./ContactContext";
import { CopyText } from "./CopyText";
import { startScroll, stopScroll } from "./SmoothScroll";

interface ContactPanelProps {
  contact: ContactSettings | null;
  global: GlobalSettings | null;
}

const CONTACT_PATH = "/contact";
const FOCUSABLE = 'a[href], button:not([disabled]), textarea, input:not([type="hidden"]):not([tabindex="-1"]), select';

export function ContactPanel({ contact, global }: ContactPanelProps) {
  const { isOpen, close, setOpenState, presetRole } = useContactPanel();
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const pushedHistory = useRef(false);
  const wasOpen = useRef(false);

  // Keep a shareable /contact URL while the panel is open (as on the reference site).
  useEffect(() => {
    if (isOpen && !wasOpen.current && window.location.pathname !== CONTACT_PATH) {
      window.history.pushState({ ...window.history.state, ayshaContact: true }, "", CONTACT_PATH);
      pushedHistory.current = true;
    }
    if (!isOpen && wasOpen.current && window.location.pathname === CONTACT_PATH) {
      if (pushedHistory.current) window.history.back();
      else window.history.replaceState(window.history.state, "", "/");
      pushedHistory.current = false;
    }
    wasOpen.current = isOpen;
  }, [isOpen]);

  // Browser back/forward opens or closes the panel.
  useEffect(() => {
    const onPop = () => {
      const onContact = window.location.pathname === CONTACT_PATH;
      if (!onContact) pushedHistory.current = false;
      wasOpen.current = onContact;
      setOpenState(onContact);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [setOpenState]);

  // Close on route changes initiated from inside the panel.
  useEffect(() => {
    if (pathname !== CONTACT_PATH && wasOpen.current && window.location.pathname !== CONTACT_PATH) {
      wasOpen.current = false;
      setOpenState(false);
    }
  }, [pathname, setOpenState]);

  // Open / close animation, scroll lock, inert background and focus management.
  useEffect(() => {
    const root = rootRef.current;
    const wrap = wrapRef.current;
    if (!root || !wrap) return;
    const main = document.querySelector("main");
    const reduce = prefersReducedMotion();

    if (isOpen) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      stopScroll();
      if (main) main.inert = true;
      scrollRef.current?.scrollTo({ top: 0 });
      gsap.killTweensOf([root, wrap]);
      gsap.set(root, { display: "block" });
      gsap.fromTo(root, { autoAlpha: 0 }, { autoAlpha: 1, duration: reduce ? 0 : 0.5, ease: "power2.out" });
      gsap.fromTo(
        wrap,
        { y: reduce ? 0 : 100, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: reduce ? 0 : 0.5, ease: "power3.out", delay: reduce ? 0 : 0.05 },
      );
      root.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });
      return;
    }

    if (root.style.display !== "block") return;
    gsap.killTweensOf([root, wrap]);
    gsap.to(wrap, { y: reduce ? 0 : 20, autoAlpha: 0, duration: reduce ? 0 : 0.15, ease: "power2.in" });
    gsap.to(root, {
      autoAlpha: 0,
      duration: reduce ? 0 : 0.25,
      onComplete: () => {
        gsap.set(root, { display: "none" });
      },
    });
    if (main) main.inert = false;
    startScroll();
    returnFocus.current?.focus?.({ preventScroll: true });
  }, [isOpen]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== "Tab" || !rootRef.current) return;
    const focusable = Array.from(rootRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  if (!contact) return null;

  const titleLines = toLines(contact.panelTitle);

  return (
    <div
      ref={rootRef}
      id="contact-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-panel-title"
      aria-describedby="contact-panel-description"
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-(--z-modal) hidden h-dvh w-full"
    >
      <div className="absolute inset-0 bg-midnight/60 backdrop-blur-[5px]" onClick={close} aria-hidden="true" />
      <div
        ref={scrollRef}
        data-lenis-prevent=""
        className="relative flex h-full w-full items-start justify-end overflow-y-auto overscroll-contain px-[1.8vw] pt-20 md:pl-[10vw] lg:pt-24 lg:pb-6 lg:pl-[16vw] xl:pl-[24vw]"
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        <div className="flex w-full max-w-[75rem] flex-col lg:min-h-full">
          <div
            ref={wrapRef}
            data-theme="glow"
            className="relative shrink-0 overflow-hidden bg-surface px-4 pt-8 pb-5 text-midnight sm:pr-12 sm:pl-10 lg:flex-1 lg:pl-14"
          >
            <button
              type="button"
              onClick={close}
              className="group absolute top-4 right-5 z-[2] -m-3 p-3 type-button"
              aria-label={`${global?.closeLabel ?? "Close"} contact panel`}
            >
              <UnderlineLabel>{global?.closeLabel ?? "Close"}</UnderlineLabel>
            </button>

            <div className="relative z-[1] grid gap-12 lg:h-full lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-8">
              <div className="flex flex-col gap-8 lg:col-span-5">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                  {contact.locationLabel && <p className="has-pointer type-caption">{contact.locationLabel}</p>}
                  {contact.timezone && <Clock timezone={contact.timezone} label={contact.timezoneLabel} />}
                </div>

                <h2 id="contact-panel-title" className="has-pointer type-caption">
                  {titleLines.map((line, index) => (
                    <span key={index} className="block min-h-[1em]">
                      {line}
                    </span>
                  ))}
                </h2>

                <div id="contact-panel-description" className="flex flex-col gap-4 type-caption">
                  {toParagraphs(contact.panelDescription).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 lg:row-span-2 lg:pt-10">
                <ContactForm contact={contact} presetRole={presetRole} isOpen={isOpen} />
              </div>

              <div className="flex flex-col gap-8 lg:col-span-5 lg:justify-end">
                <div className="flex flex-wrap gap-x-12 gap-y-6">
                  <div className="flex flex-col gap-1">
                    <p className="type-caption opacity-50">{contact.mailLabel}</p>
                    <CopyText
                      value={contact.email}
                      copiedLabel={contact.copiedLabel}
                      className="type-body font-semibold"
                    />
                  </div>

                  {contact.socialLinks.length > 0 && (
                    <div className="flex flex-col gap-1">
                      <p className="type-caption opacity-50">{contact.socialsLabel}</p>
                      <ul className="flex flex-col">
                        {contact.socialLinks.map((social) => (
                          <li key={social.id}>
                            <a
                              href={social.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex type-body font-semibold uppercase"
                            >
                              <UnderlineLabel className="py-0">{social.label} ↗</UnderlineLabel>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="h-[10vh] shrink-0 lg:hidden" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
