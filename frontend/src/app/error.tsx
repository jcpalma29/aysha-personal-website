"use client";

import { useEffect } from "react";

import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { UnderlineLabel } from "@/components/ui/UnderlineLabel";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section
      data-theme="dark"
      data-nav-theme="dark"
      className="relative -mt-(--spacing-nav) flex min-h-svh flex-col justify-end pt-32 pb-16"
    >
      <BackgroundGrid />
      <div className="container-site relative z-[1] flex flex-col items-start gap-8">
        <h1 className="max-w-[24ch] type-h2">Something went wrong.</h1>
        <p className="max-w-[60ch] text-muted">We couldn’t load this page. Please try again in a moment.</p>
        <button type="button" onClick={reset} className="group -m-3 p-3 type-button">
          <UnderlineLabel>Try again →</UnderlineLabel>
        </button>
      </div>
    </section>
  );
}
