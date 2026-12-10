import Image from "next/image";

import type { StrapiMedia } from "@/lib/strapi/types";
import { cn } from "@/lib/utils";

interface MediaImageProps {
  media: StrapiMedia | null | undefined;
  sizes: string;
  className?: string;
  /** Fill the positioned parent (object-cover) instead of using intrinsic size. */
  fill?: boolean;
  priority?: boolean;
  alt?: string;
}

/** next/image wrapper for Strapi media. Alt text comes from the Media Library. */
export function MediaImage({ media, sizes, className, fill = true, priority = false, alt }: MediaImageProps) {
  if (!media?.url) return null;
  const altText = alt ?? media.alternativeText ?? "";

  if (fill) {
    return (
      <Image
        src={media.url}
        alt={altText}
        fill
        sizes={sizes}
        quality={80}
        priority={priority}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    <Image
      src={media.url}
      alt={altText}
      width={media.width ?? 1600}
      height={media.height ?? 1000}
      sizes={sizes}
      quality={80}
      priority={priority}
      className={className}
    />
  );
}
