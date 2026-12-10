import Image from "next/image";

import { cn } from "@/lib/utils";

export function PoweredBy({ className }: { className?: string }) {
  return (
    <a
      href="https://jcami.dev"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Powered by jcami.dev"
      className={cn("group relative items-center", className)}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full bottom-full translate-x-2 max-md:hidden type-micro whitespace-nowrap uppercase opacity-0 transition-[opacity,transform] duration-(--duration-base) ease-aysha group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
      >
        Powered by jcami.dev
      </span>
      <Image
        src="/jcami-dev-logo.png"
        alt=""
        width={40}
        height={40}
        loading="lazy"
        className="size-10 shrink-0 rounded-full border border-line object-cover transition-transform duration-(--duration-base) ease-aysha group-hover:scale-110"
      />
    </a>
  );
}
