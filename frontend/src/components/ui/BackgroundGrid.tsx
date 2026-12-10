import { cn } from "@/lib/utils";

/** The 13 vertical guide lines that run behind every section of the reference layout. */
export function BackgroundGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-0 mx-auto flex justify-between",
        "max-w-[min(calc(100%-var(--spacing-gutter)*2+1.5rem),calc(var(--container-site)+1.5rem))]",
        className,
      )}
    >
      {Array.from({ length: 13 }, (_, index) => (
        <span key={index} className={cn("w-px bg-grid", index % 2 === 1 && "max-md:hidden")} />
      ))}
    </div>
  );
}
