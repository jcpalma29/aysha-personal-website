import Link from "next/link";

import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { HoverUnderline } from "@/components/ui/UnderlineLabel";
import type { ProjectSummary } from "@/lib/strapi/types";

interface ProjectPagerProps {
  previous: ProjectSummary | null;
  next: ProjectSummary | null;
  previousLabel: string | null;
  nextLabel: string | null;
}

/** Previous / next project navigation (wraps around the portfolio). */
export function ProjectPager({ previous, next, previousLabel, nextLabel }: ProjectPagerProps) {
  if (!previous && !next) return null;

  const item = (project: ProjectSummary, label: string, align: "start" | "end") => (
    <Link
      href={`/properties/${project.slug}`}
      rel={align === "start" ? "prev" : "next"}
      className={`group flex flex-col gap-3 py-10 md:py-14 ${align === "end" ? "items-end text-right" : ""}`}
    >
      <span className="type-caption text-muted">{label}</span>
      <span className="type-h3">
        <HoverUnderline>{project.title}</HoverUnderline>
      </span>
    </Link>
  );

  return (
    <nav aria-label="Projects" data-theme="dark" className="relative">
      <BackgroundGrid />
      <div className="container-site relative z-[1] grid grid-cols-1 divide-y divide-line md:grid-cols-2 md:divide-y-0">
        <div>{previous && item(previous, previousLabel ?? "← Previous", "start")}</div>
        <div className="md:border-l md:border-line">{next && item(next, nextLabel ?? "Next →", "end")}</div>
      </div>
    </nav>
  );
}
