import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Double-underline label used by every text button.
 * On hover the resting line retracts to the right while a second line draws in from the left.
 * Requires a `group` ancestor.
 */
export function UnderlineLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("relative inline-flex py-[0.3em] pr-[0.1em] pl-[0.05em]", className)}>
      {children}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[0.09em] w-full origin-right bg-current transition-transform delay-300 duration-(--duration-base) ease-aysha group-hover:scale-x-0 group-hover:delay-0 group-focus-visible:scale-x-0 group-focus-visible:delay-0"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[0.09em] w-full origin-left scale-x-0 bg-current transition-transform delay-0 duration-(--duration-base) ease-aysha group-hover:scale-x-100 group-hover:delay-300 group-focus-visible:scale-x-100 group-focus-visible:delay-300"
      />
    </span>
  );
}

/** Single underline that draws in on hover (navigation and footer links). Requires a `group` ancestor. */
export function HoverUnderline({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("relative inline-flex", className)}>
      {children}
      <span
        aria-hidden="true"
        className="absolute -bottom-[0.1em] left-0 h-[0.08em] w-full origin-right scale-x-0 bg-current transition-transform duration-(--duration-base) ease-aysha group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100"
      />
    </span>
  );
}
