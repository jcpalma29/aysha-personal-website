import Link from "next/link";

import { ImageReveal } from "@/components/ui/ImageReveal";
import { MediaImage } from "@/components/ui/MediaImage";
import { UnderlineLabel } from "@/components/ui/UnderlineLabel";
import type { ProjectsPage, ProjectSummary } from "@/lib/strapi/types";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectSummary;
  labels: Pick<ProjectsPage, "statusLabel" | "locationLabel" | "viewProjectLabel"> | null;
  layout?: "stack" | "row";
  headingLevel?: "h2" | "h3";
  sizes?: string;
  className?: string;
}

export function ProjectDetailList({
  items,
  className,
}: {
  items: { label: string | null | undefined; value: string | null | undefined }[];
  className?: string;
}) {
  const visible = items.filter((item) => item.label && item.value);
  if (!visible.length) return null;
  return (
    <dl className={cn("flex flex-col", className)}>
      {visible.map((item) => (
        <div key={item.label} className="grid grid-cols-5 gap-x-4 border-t border-line py-2 last:border-b">
          <dt className="has-pointer col-span-2 type-caption">{item.label}</dt>
          <dd className="col-span-3 type-caption">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Project card used on the home showcase, the projects index and related projects. */
export function ProjectCard({
  project,
  labels,
  layout = "stack",
  headingLevel = "h3",
  sizes,
  className,
}: ProjectCardProps) {
  const Heading = headingLevel;
  const href = `/properties/${project.slug}`;
  const isRow = layout === "row";

  return (
    <article
      data-project-card=""
      data-project-title={project.title}
      className={cn("group/card flex flex-col gap-6", isRow && "md:grid md:grid-cols-12 md:gap-x-5", className)}
    >
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={cn("relative block aspect-[6.6/4.7] overflow-hidden", isRow && "md:col-span-7")}
      >
        <MediaImage
          media={project.coverImage}
          sizes={sizes ?? (isRow ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 1024px) 42vw, 100vw")}
          className="transition-transform duration-(--duration-slow) ease-aysha group-hover/card:scale-[1.04]"
        />
        <ImageReveal columns={5} />
      </Link>

      <div
        className={cn(
          "flex flex-1 flex-col gap-6 pb-8",
          isRow && "md:col-span-4 md:col-start-9 md:justify-between md:pb-0",
        )}
      >
        <div className="flex flex-col gap-3">
          <Heading className="type-h4">
            <Link href={href} className="transition-colors duration-(--duration-fast) hover:text-hover">
              {project.title}
            </Link>
          </Heading>
          <p className="max-w-[70ch] type-small text-muted">{project.shortDescription}</p>
        </div>
        <div className="flex flex-col gap-6">
          <ProjectDetailList
            items={[
              { label: labels?.statusLabel, value: project.projectStatus },
              { label: labels?.locationLabel, value: project.location },
            ]}
          />
          <Link
            href={href}
            className="group -m-3 w-fit p-3 type-button"
            aria-label={`${labels?.viewProjectLabel ?? "View project"}: ${project.title}`}
          >
            <UnderlineLabel>{labels?.viewProjectLabel ?? "View project →"}</UnderlineLabel>
          </Link>
        </div>
      </div>
    </article>
  );
}
