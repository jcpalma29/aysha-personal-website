import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { CmsLink } from "@/components/ui/CmsLink";
import { MediaImage } from "@/components/ui/MediaImage";
import { RevealText } from "@/components/ui/RevealText";
import type { CtaSection } from "@/lib/strapi/types";
import { cn, toParagraphs } from "@/lib/utils";

/** Full-bleed closing call-to-action. Renders on a photograph when one is supplied. */
export function CtaBanner({ cta }: { cta: CtaSection | null }) {
  if (!cta) return null;
  const hasImage = !!cta.backgroundImage;

  return (
    <section
      data-theme="dark"
      className={cn("relative flex flex-col py-6", hasImage ? "min-h-[90vh]" : "min-h-[70vh] section-pad")}
    >
      {hasImage && (
        <div className="absolute inset-0">
          <MediaImage media={cta.backgroundImage} sizes="100vw" />
          <div aria-hidden="true" className="absolute inset-0 bg-midnight/55" />
        </div>
      )}
      <BackgroundGrid />
      <div className="container-site relative z-[1] flex flex-1 flex-col justify-center">
        <div className="flex max-w-[90ch] flex-col items-start gap-4 lg:gap-10">
          <RevealText as="h2" className="type-h2">
            {cta.heading}
          </RevealText>
          {toParagraphs(cta.description).map((paragraph) => (
            <p key={paragraph} className="max-w-[60ch] text-muted">
              {paragraph}
            </p>
          ))}
          <CmsLink link={cta.link} />
        </div>
      </div>
    </section>
  );
}
