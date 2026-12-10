"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { CmsLink } from "@/components/ui/CmsLink";
import { Logo } from "@/components/ui/Logo";
import { UnderlineLabel } from "@/components/ui/UnderlineLabel";
import { gsap } from "@/lib/gsap";
import type { ContactSettings, GlobalSettings } from "@/lib/strapi/types";
import { cn } from "@/lib/utils";

import { CopyText } from "./CopyText";
import { startScroll, stopScroll } from "./SmoothScroll";

interface HeaderProps {
  global: GlobalSettings | null;
  contact: ContactSettings | null;
}

export function Header({ global, contact }: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const siteName = global?.siteName ?? "AYSHA";
  const navigation = global?.headerNavigation ?? [];

  // Hide on scroll down, reveal on scroll up; switch to the solid bar after 200px.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let lastY = window.scrollY;
    let hidden = false;

    const update = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 5) return;
      setScrolled(y >= 200);
      const shouldHide = y > lastY && y > 30;
      if (shouldHide !== hidden) {
        hidden = shouldHide;
        gsap.to(header, { yPercent: shouldHide ? -110 : 0, duration: 0.4, ease: "power3.out" });
      }
      lastY = y;
    };

    setScrolled(window.scrollY >= 200);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Always show the bar again after navigating.
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (headerRef.current) gsap.set(headerRef.current, { yPercent: 0 });
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    stopScroll();
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      startScroll();
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      ref={headerRef}
      data-site-header=""
      data-scrolled={scrolled ? "true" : "false"}
      data-menu-open={menuOpen ? "true" : "false"}
      className="fixed inset-x-0 top-0 z-(--z-nav) h-(--spacing-nav) bg-surface text-fg transition-colors duration-(--duration-fast)"
    >
      <a
        href="#main"
        className="absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-[200%] bg-midnight px-6 py-3 type-micro text-plaster opacity-0 transition focus-visible:translate-y-2 focus-visible:opacity-100"
      >
        {global?.skipLinkLabel ?? "Skip to main content"}
      </a>

      <div className="container-site grid-site h-full items-center">
        <Link href="/" aria-label={`${siteName} — home`} className="col-span-6 w-20 md:col-span-7" onClick={closeMenu}>
          <Logo title={siteName} />
        </Link>

        <nav aria-label="Primary" className="col-span-2 hidden items-center gap-7 md:flex">
          {navigation
            .filter((item) => !item.opensContactPanel)
            .map((item) => (
              <CmsLink key={item.id} link={item} variant="nav" />
            ))}
        </nav>

        <div className="col-span-6 flex items-center justify-end md:col-span-3">
          <CmsLink link={global?.headerCta} variant="button-small" className="max-md:hidden" />
          <button
            type="button"
            className="group -m-1 p-1 type-nav md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <UnderlineLabel>
              {menuOpen ? (global?.closeLabel ?? "Close") : (global?.menuLabel ?? "Menu")}
            </UnderlineLabel>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        data-lenis-prevent=""
        className={cn(
          "absolute inset-x-0 top-full flex h-[calc(100dvh-var(--spacing-nav))] flex-col justify-between overflow-y-auto overscroll-contain bg-surface pt-12 pb-8 transition-[opacity,visibility] duration-(--duration-fast) md:hidden",
          menuOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav aria-label="Mobile" className="container-site">
          <ul className="flex flex-col gap-2">
            {navigation.map((item, index) => (
              <li
                key={item.id}
                style={{ transitionDelay: menuOpen ? `${index * 50}ms` : "0ms" }}
                className={cn(
                  "transition-[opacity,transform] duration-(--duration-base) ease-aysha",
                  menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                )}
              >
                <CmsLink link={item} variant="plain" className="type-h2" onActivate={closeMenu} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="container-site mt-16 grid grid-cols-2 gap-6">
          <ul className="flex flex-col gap-1">
            {contact?.email && (
              <li>
                <CopyText value={contact.email} copiedLabel={contact.copiedLabel} className="type-micro" />
              </li>
            )}
            {contact?.phone && (
              <li>
                <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="type-micro">
                  {contact.phone}
                </a>
              </li>
            )}
          </ul>
          <ul className="flex flex-col gap-1">
            {contact?.socialLinks.map((social) => (
              <li key={social.id}>
                <a href={social.url} target="_blank" rel="noopener noreferrer" className="type-micro">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
