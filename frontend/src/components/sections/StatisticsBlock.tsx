import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { RevealText } from "@/components/ui/RevealText";
import type { StatisticsSection } from "@/lib/strapi/types";

/** Row of large figures with labels. */
export function StatisticsBlock({
  section,
}: {
  section: Pick<StatisticsSection, "heading" | "description" | "items">;
}) {
  if (!section.items?.length) return null;

  return (
    <section data-theme="dark" className="relative section-pad">
      <BackgroundGrid />
      <div className="container-site relative z-[1] flex flex-col gap-12">
        {(section.heading || section.description) && (
          <div className="flex max-w-[60ch] flex-col gap-4">
            {section.heading && (
              <RevealText as="h2" className="has-pointer type-h5">
                {section.heading}
              </RevealText>
            )}
            {section.description && <p className="text-muted">{section.description}</p>}
          </div>
        )}
        <dl className="grid gap-x-(--spacing-gap) gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {section.items.map((item) => (
            <div key={item.id} className="flex flex-col gap-3 border-t border-line pt-4">
              <dt className="order-2 type-caption text-muted">{item.label}</dt>
              <dd className="order-1 type-h1">{item.value}</dd>
              {item.description && <dd className="order-3 type-small text-muted">{item.description}</dd>}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
