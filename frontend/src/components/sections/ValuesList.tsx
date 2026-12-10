import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { CmsLink } from "@/components/ui/CmsLink";
import { RevealText } from "@/components/ui/RevealText";
import type { CompanyValuesSection } from "@/lib/strapi/types";
import { cn, pad2, toParagraphs } from "@/lib/utils";

interface ValuesListProps {
  section: CompanyValuesSection | null;
  /** `statements` sets each item as a large standalone statement (mission & vision). */
  variant?: "list" | "statements";
  theme?: "light" | "dark";
}

/** Heading column beside a numbered list of values, or a pair of large statements. */
export function ValuesList({ section, variant = "list", theme = "light" }: ValuesListProps) {
  if (!section?.items.length) return null;
  const isStatements = variant === "statements";

  return (
    <section data-theme={theme} className="relative section-pad">
      <BackgroundGrid />
      <div className="container-site relative z-[1]">
        <div className="grid-site gap-y-10">
          <div className="col-span-12 flex flex-col gap-4 lg:col-span-4">
            {section.eyebrow && <p className="has-pointer type-caption text-muted">{section.eyebrow}</p>}
            {section.heading && (
              <RevealText as="h2" className={isStatements ? "has-pointer type-h5" : "type-h2"}>
                {section.heading}
              </RevealText>
            )}
            {section.description && <p className="max-w-[50ch] text-muted">{section.description}</p>}
            <CmsLink link={section.link} className="mt-4" />
          </div>

          <ul
            className={cn(
              "col-span-12 lg:col-span-7 lg:col-start-6",
              isStatements ? "grid gap-12 md:grid-cols-2 md:gap-(--spacing-gap)" : "flex flex-col",
            )}
          >
            {section.items.map((item, index) =>
              isStatements ? (
                <li key={item.id} className="flex flex-col gap-6 border-t border-line pt-4">
                  <h3 className="type-caption text-muted">{item.title}</h3>
                  {toParagraphs(item.description).map((paragraph) => (
                    <p key={paragraph} className="type-h4">
                      {paragraph}
                    </p>
                  ))}
                </li>
              ) : (
                <li
                  key={item.id}
                  className="grid grid-cols-12 gap-x-(--spacing-gap) gap-y-2 border-t border-line py-5 last:border-b"
                >
                  <span aria-hidden="true" className="col-span-2 pt-1 type-caption text-muted md:col-span-1">
                    {pad2(index + 1)}
                  </span>
                  <h3 className="col-span-10 type-h4 md:col-span-5">{item.title}</h3>
                  <div className="col-span-10 col-start-3 flex flex-col gap-3 text-muted md:col-span-6 md:col-start-7">
                    {toParagraphs(item.description).map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
