import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectCard, ProjectDetailList } from "@/components/projects/ProjectCard";
import { ProjectPager } from "@/components/projects/ProjectPager";
import { FlexibleSections } from "@/components/sections/FlexibleSections";
import { ImageGallery } from "@/components/sections/ImageGallery";
import { RichText } from "@/components/sections/RichText";
import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { MediaImage } from "@/components/ui/MediaImage";
import { RevealText } from "@/components/ui/RevealText";
import { UnderlineLabel } from "@/components/ui/UnderlineLabel";
import { getProjectBySlug, getProjects, getProjectsPage } from "@/lib/strapi/api";
import { formatMonthYear, getSiteUrl, pad2 } from "@/lib/utils";

export const PLACEHOLDER_SLUG = "__placeholder__";

/** Full case study for one project. Reads the route param itself so the page shell can be shared. */
export async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === PLACEHOLDER_SLUG) notFound();

  const [project, projects, labels] = await Promise.all([getProjectBySlug(slug), getProjects(), getProjectsPage()]);
  if (!project) notFound();

  const position = projects.findIndex((item) => item.slug === project.slug);
  const total = projects.length;
  const previous = total > 1 && position >= 0 ? projects[(position - 1 + total) % total] : null;
  const next = total > 1 && position >= 0 ? projects[(position + 1) % total] : null;

  const heroImage = project.heroImage ?? project.coverImage;
  const gallery = project.gallery ?? [];
  const portraitImages = gallery.slice(0, 3);
  const wideImages = gallery.slice(3);
  const related = project.relatedProjects?.length
    ? project.relatedProjects
    : projects.filter((item) => item.slug !== project.slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: project.title,
    description: project.shortDescription,
    url: `${getSiteUrl()}/properties/${project.slug}`,
    image: heroImage?.url,
    address: project.location ? { "@type": "PostalAddress", addressLocality: project.location } : undefined,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header data-theme="light" className="relative pt-12 pb-12 md:pt-16 lg:pb-16">
        <BackgroundGrid />
        <div className="container-site relative z-[1] flex flex-col gap-10 lg:gap-14">
          <Link href="/properties" className="group -m-3 w-fit p-3 type-button">
            <UnderlineLabel>{labels?.backLabel ?? "← All projects"}</UnderlineLabel>
          </Link>

          <div className="grid-site gap-y-6">
            <RevealText as="h1" onLoad className="col-span-12 type-h1 lg:col-span-7">
              {project.title}
            </RevealText>
            {project.introduction && (
              <p className="col-span-12 type-body-lg text-muted md:col-span-8 lg:col-span-4 lg:col-start-9 lg:self-end">
                {project.introduction}
              </p>
            )}
          </div>

          <div className="grid-site gap-y-8 border-t border-line pt-6">
            <ProjectDetailList
              className="col-span-12 md:col-span-7 lg:col-span-5"
              items={[
                { label: labels?.statusLabel, value: project.projectStatus },
                { label: labels?.locationLabel, value: project.location },
                { label: labels?.categoryLabel, value: project.category },
                { label: labels?.completionLabel, value: formatMonthYear(project.completionDate) },
              ]}
            />
            {position >= 0 && (
              <p
                aria-label={`${position + 1} / ${total}`}
                className="col-span-12 type-display text-muted md:col-span-5 md:col-start-8 md:border-l md:border-line md:pl-(--spacing-gap) md:text-right lg:col-span-6 lg:col-start-7"
              >
                {pad2(position + 1)}
                <span className="text-line"> /{pad2(total)}</span>
              </p>
            )}
          </div>
        </div>
      </header>

      {heroImage && (
        <div data-theme="light" className="relative">
          <div className="container-site">
            <div className="relative aspect-[4/3] overflow-clip bg-neutral-200 md:aspect-[16/9]">
              <MediaImage media={heroImage} sizes="100vw" priority />
              <ImageReveal columns={7} onLoad />
            </div>
          </div>
        </div>
      )}

      <section data-theme="light" className="relative section-pad">
        <BackgroundGrid />
        <div className="container-site relative z-[1] flex flex-col gap-16 lg:gap-24">
          {project.description?.length ? (
            <div className="grid-site gap-y-6">
              <h2 className="has-pointer col-span-12 type-caption lg:col-span-4">
                {labels?.overviewHeading ?? "Overview"}
              </h2>
              <RichText
                blocks={project.description}
                className="col-span-12 type-body-lg lg:col-span-7 lg:col-start-6"
              />
            </div>
          ) : null}

          {(project.specifications?.length > 0 || project.architecturalDetails?.length > 0) && (
            <div className="grid-site gap-y-12">
              {project.specifications?.length > 0 && (
                <div className="col-span-12 flex flex-col gap-4 md:col-span-6 lg:col-span-5 lg:col-start-1">
                  <h2 className="has-pointer type-caption">{labels?.specificationsHeading ?? "Specifications"}</h2>
                  <ProjectDetailList
                    items={project.specifications.map((spec) => ({ label: spec.label, value: spec.value }))}
                  />
                </div>
              )}
              {project.architecturalDetails?.length > 0 && (
                <div className="col-span-12 flex flex-col gap-4 md:col-span-6 lg:col-span-6 lg:col-start-7">
                  <h2 className="has-pointer type-caption">{labels?.detailsHeading ?? "Architectural details"}</h2>
                  <ProjectDetailList
                    items={project.architecturalDetails.map((detail) => ({ label: detail.label, value: detail.value }))}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {gallery.length > 0 && (
          <div className="relative z-[1] mt-16 flex flex-col gap-(--spacing-gap) lg:mt-24">
            <ImageGallery images={portraitImages} layout={portraitImages.length === 3 ? "trio" : "grid"} />
            <ImageGallery images={wideImages} layout="full" />
          </div>
        )}
      </section>

      <FlexibleSections sections={project.sections} />

      {related.length > 0 && (
        <section data-theme="light" className="relative border-t border-line section-pad">
          <BackgroundGrid />
          <div className="container-site relative z-[1] flex flex-col gap-12">
            <RevealText as="h2" className="type-h2">
              {labels?.relatedHeading ?? "Related projects"}
            </RevealText>
            <ul className="grid gap-x-(--spacing-gap) gap-y-12 md:grid-cols-2">
              {related.map((item) => (
                <li key={item.documentId}>
                  <ProjectCard project={item} labels={labels} sizes="(min-width: 768px) 48vw, 100vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ProjectPager
        previous={previous}
        next={next}
        previousLabel={labels?.previousLabel ?? null}
        nextLabel={labels?.nextLabel ?? null}
      />
    </article>
  );
}
