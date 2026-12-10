import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { CmsLink } from "@/components/ui/CmsLink";
import { MediaImage } from "@/components/ui/MediaImage";
import { RevealText } from "@/components/ui/RevealText";
import type { CompanyValuesSection } from "@/lib/strapi/types";
import { toParagraphs } from "@/lib/utils";

/**
 * Dark feature with a photographic background and translucent cards
 * (the reference's "model" section). Used for the home approach and about approach.
 */
export function ValuesFeature({ section }: { section: CompanyValuesSection | null }) {
  if (!section) return null;

  return (
    <section data-theme="dark" className="relative flex min-h-[80vh] items-center section-pad">
      {section.backgroundImage && (
        <div className="absolute inset-0">
          <MediaImage media={section.backgroundImage} sizes="100vw" />
          <div aria-hidden="true" className="absolute inset-0 bg-midnight/65" />
        </div>
      )}
      <BackgroundGrid />
      <div className="container-site relative z-[1]">
        <div className="grid-site gap-y-12">
          <div className="col-span-12 flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="flex max-w-[51ch] flex-col gap-4">
              {section.eyebrow && <p className="has-pointer type-caption">{section.eyebrow}</p>}
              {section.heading && (
                <RevealText as="h2" className="type-h2">
                  {section.heading}
                </RevealText>
              )}
              {section.description && <p className="text-muted">{section.description}</p>}
            </div>
            <CmsLink link={section.link} />
          </div>

          <ul className="col-span-12 grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {section.items.map((item) => (
              <li
                key={item.id}
                className="flex h-full flex-col gap-8 border border-grid bg-midnight/40 px-4 py-6 backdrop-blur-[3px]"
              >
                <h3 className="type-h5">{item.title}</h3>
                <div className="flex flex-col gap-3 type-small text-muted">
                  {toParagraphs(item.description).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
