import Image from "next/image";

import { cn } from "@/lib/utils";

export function PoweredBy({ className }: { className?: string }) {
  return (
    <div className={cn("group relative items-center", className)}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full bottom-full translate-x-2 max-md:hidden type-micro whitespace-nowrap uppercase opacity-0 transition-[opacity,transform] duration-(--duration-base) ease-aysha group-hover:translate-x-0 group-hover:opacity-100"
      >
        Powered by JOANE CAMILLE
      </span>
      <Image
        src="/jcami-dev-logo.png"
        alt="Powered by JOANE CAMILLE"
        width={40}
        height={40}
        loading="lazy"
        className="size-10 shrink-0 rounded-full border border-line object-cover transition-transform duration-(--duration-base) ease-aysha group-hover:scale-110"
      />
    </div>
  );
}
