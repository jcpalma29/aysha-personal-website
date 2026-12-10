import { BackgroundGrid } from "@/components/ui/BackgroundGrid";

/**
 * Shown when a page's content is unpublished or the CMS is unreachable.
 * Deliberately minimal: production copy always comes from Strapi.
 */
export function EmptyState() {
  return (
    <section
      data-theme="dark"
      data-nav-theme="dark"
      className="relative -mt-(--spacing-nav) flex min-h-svh items-end pt-32 pb-16"
    >
      <BackgroundGrid />
      <div className="container-site relative z-[1]">
        <p className="has-pointer type-caption text-muted" role="status">
          Content is being prepared. Please check back shortly.
        </p>
      </div>
    </section>
  );
}
