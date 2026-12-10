"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

import { useContactPanel } from "@/components/layout/ContactContext";
import { scrollToId } from "@/lib/scroll";
import type { LinkItem } from "@/lib/strapi/types";
import { cn, isExternalUrl } from "@/lib/utils";

import { HoverUnderline, UnderlineLabel } from "./UnderlineLabel";

type Variant = "button" | "button-small" | "nav" | "plain";

interface CmsLinkProps {
  link: LinkItem | null | undefined;
  variant?: Variant;
  className?: string;
  children?: ReactNode;
  onActivate?: () => void;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  button: "type-button -m-3 p-3",
  "button-small": "type-nav -m-1 p-1",
  nav: "type-nav transition-colors duration-(--duration-fast) hover:text-hover",
  plain: "",
};

/**
 * Renders a CMS-managed link. Links flagged `opensContactPanel` open the contact panel
 * (optionally preselecting a role) instead of navigating.
 */
export function CmsLink({ link, variant = "button", className, children, onActivate }: CmsLinkProps) {
  const contact = useContactPanel();
  const pathname = usePathname();
  if (!link?.label) return null;

  const label = children ?? link.label;
  const content =
    variant === "button" || variant === "button-small" ? (
      <UnderlineLabel>{label}</UnderlineLabel>
    ) : variant === "nav" ? (
      <HoverUnderline>{label}</HoverUnderline>
    ) : (
      label
    );
  const classes = cn("group inline-flex w-fit items-center uppercase", VARIANT_CLASSES[variant], className);

  if (link.opensContactPanel) {
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      onActivate?.();
      contact.open({ presetRole: link.presetRole });
    };
    return (
      <a href="/contact" onClick={handleClick} className={classes} aria-haspopup="dialog" aria-controls="contact-panel">
        {content}
      </a>
    );
  }

  const href = link.url || "/";

  if (link.isExternal || isExternalUrl(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} onClick={onActivate}>
        {content}
      </a>
    );
  }

  // Section links on the current page (e.g. "/#intro" on the home page) scroll smoothly instead of navigating.
  const [hrefPath, hash] = href.split("#");
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onActivate?.();
    if (!hash || (hrefPath || pathname) !== pathname || !document.getElementById(hash)) return;
    event.preventDefault();
    // Wait a frame so a closing menu can release the scroll lock first.
    requestAnimationFrame(() => scrollToId(hash));
  };

  return (
    <Link href={href} className={classes} onClick={handleClick}>
      {content}
    </Link>
  );
}
