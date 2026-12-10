import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ImageGallery } from "@/components/sections/ImageGallery";
import { ImageTextBlock } from "@/components/sections/ImageTextBlock";
import { RichText } from "@/components/sections/RichText";
import { StatisticsBlock } from "@/components/sections/StatisticsBlock";
import { ValuesFeature } from "@/components/sections/ValuesFeature";
import type { FlexibleSection } from "@/lib/strapi/types";

/** Renders a Strapi dynamic zone. Unknown components are skipped so new CMS components never break a page. */
export function FlexibleSections({ sections }: { sections: FlexibleSection[] | null | undefined }) {
  if (!sections?.length) return null;

  return (
    <>
      {sections.map((section) => {
        const key = `${section.__component}-${section.id}`;
        switch (section.__component) {
          case "sections.rich-text":
            return (
              <section key={key} data-theme="light" className="relative section-pad">
                <BackgroundGrid />
                <div className="container-site relative z-[1] grid-site gap-y-6">
                  {section.heading && (
                    <h2 className="has-pointer col-span-12 type-caption lg:col-span-4">{section.heading}</h2>
                  )}
                  <RichText blocks={section.body} className="col-span-12 text-muted lg:col-span-7 lg:col-start-6" />
                </div>
              </section>
            );
          case "sections.image-text":
            return <ImageTextBlock key={key} section={section} />;
          case "sections.image-gallery":
            return (
              <section key={key} data-theme="light" className="relative section-pad">
                <ImageGallery images={section.images} layout={section.layout} heading={section.heading} />
              </section>
            );
          case "sections.statistics":
            return <StatisticsBlock key={key} section={section} />;
          case "sections.cta":
            return <CtaBanner key={key} cta={section} />;
          case "sections.company-values":
            return <ValuesFeature key={key} section={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
