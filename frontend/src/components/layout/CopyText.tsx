"use client";

import { useEffect, useRef, useState } from "react";

import { HoverUnderline } from "@/components/ui/UnderlineLabel";
import { cn } from "@/lib/utils";

interface CopyTextProps {
  value: string;
  copiedLabel?: string | null;
  className?: string;
}

/** Click-to-copy email (as on the reference). Falls back to a mailto link when the clipboard is unavailable. */
export function CopyText({ value, copiedLabel, className }: CopyTextProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleClick = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!navigator.clipboard) return;
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 3000);
    } catch {
      window.location.href = `mailto:${value}`;
    }
  };

  return (
    <a href={`mailto:${value}`} onClick={handleClick} className={cn("group inline-flex uppercase", className)}>
      <HoverUnderline>
        <span className={cn("transition-opacity duration-(--duration-fast)", copied ? "opacity-0" : "opacity-100")}>
          {value}
        </span>
        <span
          aria-live="polite"
          className={cn(
            "absolute inset-0 whitespace-nowrap transition-opacity duration-(--duration-fast)",
            copied ? "opacity-100" : "opacity-0",
          )}
        >
          {copied ? (copiedLabel ?? "Copied!") : ""}
        </span>
      </HoverUnderline>
    </a>
  );
}
