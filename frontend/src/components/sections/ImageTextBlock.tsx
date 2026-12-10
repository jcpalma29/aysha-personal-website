import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { CmsLink } from "@/components/ui/CmsLink";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { MediaImage } from "@/components/ui/MediaImage";
import { RevealText } from "@/components/ui/RevealText";
import type { ImageTextSection } from "@/lib/strapi/types";
import { cn, toParagraphs } from "@/lib/utils";

interface ImageTextBlockProps {
  section: ImageTextSection | null;
  theme?: "light" | "dark";
  id?: string;
}

/** Editorial image + text composition (portrait image on one side, heading and copy on the other). */
export function ImageTextBlock({ section, theme = "light", id }: ImageTextBlockProps) {
  if (!section) return null;
  const imageRight = section.imagePosition === "right";

  return (
    <section id={id} data-theme={theme} className="relative section-pad">
      <BackgroundGrid />
      <div className="container-site relative z-[1]">
        <div className="grid-site gap-y-8">
          <div
            className={cn(
              "relative col-span-12 aspect-[4/5] overflow-clip md:col-span-5 md:aspect-[4.35/4.92] lg:col-span-4",
              imageRight && "md:order-2 md:col-start-8 lg:col-start-9",
            )}
          >
            <MediaImage media={section.image} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 42vw, 100vw" />
            <ImageReveal columns={5} />
          </div>

          <div
            className={cn(
              "col-span-12 flex flex-col justify-between gap-6 md:col-span-6 md:mt-0 lg:col-span-6",
              imageRight ? "md:order-1 md:col-start-1" : "md:col-start-7 lg:col-start-7",
            )}
          >
            <div className="flex flex-col gap-4">
              {section.eyebrow && <p className="has-pointer type-caption text-muted">{section.eyebrow}</p>}
              {section.heading && (
                <RevealText as="h2" className="type-h3">
                  {section.heading}
                </RevealText>
              )}
            </div>
            <div className="flex flex-col gap-4 text-muted">
              {toParagraphs(section.body).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <CmsLink link={section.link} className="mt-4 text-fg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
