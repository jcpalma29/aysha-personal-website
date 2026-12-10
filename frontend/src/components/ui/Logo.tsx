import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  title?: string;
  /** Adds data hooks used by the loader's line-drawing animation. */
  drawable?: boolean;
}

/**
 * AYSHA wordmark — an original monoline mark drawn on a strict 64 × 80 module,
 * with chamfered shoulders that echo the A-frame and a squared S.
 */
const LETTER_PATHS = [
  "M6 80V24L24 6H40L58 24V80M6 50H58",
  "M6 0V26L20 40H44L58 26V0M32 40V80",
  "M64 6H18L6 18V34L12 40H52L58 46V62L46 74H0",
  "M6 0V80M58 0V80M6 40H58",
  "M6 80V24L24 6H40L58 24V80M6 50H58",
];

export function Logo({ className, title = "AYSHA", drawable = false }: LogoProps) {
  return (
    <svg
      viewBox="0 0 400 80"
      fill="none"
      stroke="currentColor"
      strokeWidth={12}
      strokeLinecap="butt"
      strokeLinejoin="miter"
      className={cn("block h-auto", className)}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      {LETTER_PATHS.map((d, index) => (
        <path key={index} d={d} transform={`translate(${index * 84} 0)`} data-logo-path={drawable ? "" : undefined} />
      ))}
    </svg>
  );
}
