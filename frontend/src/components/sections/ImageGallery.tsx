import { ImageReveal } from "@/components/ui/ImageReveal";
import { MediaImage } from "@/components/ui/MediaImage";
import type { StrapiMedia } from "@/lib/strapi/types";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  images: StrapiMedia[] | null | undefined;
  layout?: "trio" | "full" | "grid" | null;
  heading?: string | null;
  className?: string;
}

const layoutClass = {
  trio: "grid gap-(--spacing-gap) md:grid-cols-3",
  grid: "grid gap-(--spacing-gap) sm:grid-cols-2",
  full: "flex flex-col gap-(--spacing-gap)",
};

const aspectClass = {
  trio: "aspect-[6.5/7]",
  grid: "aspect-[4/3]",
  full: "aspect-[16/9]",
};

const sizes = {
  trio: "(min-width: 768px) 32vw, 100vw",
  grid: "(min-width: 640px) 48vw, 100vw",
  full: "100vw",
};

/** Project imagery: a row of three portraits, a two-column grid, or stacked full-width frames. */
export function ImageGallery({ images, layout, heading, className }: ImageGalleryProps) {
  if (!images?.length) return null;
  const mode = layout ?? "grid";

  return (
    <div className={cn("container-site flex flex-col gap-6", className)}>
      {heading && <h2 className="has-pointer type-caption">{heading}</h2>}
      <div className={layoutClass[mode]}>
        {images.map((image) => (
          <figure key={image.documentId} className={cn("relative overflow-clip bg-neutral-200", aspectClass[mode])}>
            <MediaImage media={image} sizes={sizes[mode]} />
            <ImageReveal columns={mode === "full" ? 7 : 4} />
          </figure>
        ))}
      </div>
    </div>
  );
}
