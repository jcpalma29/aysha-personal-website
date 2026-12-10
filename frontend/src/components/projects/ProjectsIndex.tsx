"use client";

import { useMemo, useRef, useState } from "react";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { ProjectsPage, ProjectSummary } from "@/lib/strapi/types";
import { cn } from "@/lib/utils";

interface ProjectsIndexProps {
  projects: ProjectSummary[];
  labels: ProjectsPage | null;
}

/** "Completed, Leasing" → "Completed": the broad phase used for filtering. */
function statusGroup(status: string | null): string | null {
  return status?.split(",")[0]?.trim() || null;
}

/** Project list with an optional status filter (shown only when there is more than one status). */
export function ProjectsIndex({ projects, labels }: ProjectsIndexProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<string | null>(null);

  const groups = useMemo(
    () =>
      Array.from(
        new Set(
          projects.map((project) => statusGroup(project.projectStatus)).filter((group): group is string => !!group),
        ),
      ),
    [projects],
  );
  const visible = filter ? projects.filter((project) => statusGroup(project.projectStatus) === filter) : projects;

  useGSAP(
    () => {
      ScrollTrigger.refresh();
      if (prefersReducedMotion() || filter === null) return;
      gsap.from("[data-project-card]", { autoAlpha: 0, y: 24, duration: 0.6, ease: "aysha", stagger: 0.06 });
    },
    { scope: ref, dependencies: [filter], revertOnUpdate: true },
  );

  const options: { value: string | null; label: string }[] = [
    { value: null, label: labels?.allFilterLabel ?? "All" },
    ...groups.map((group) => ({ value: group, label: group })),
  ];

  return (
    <div ref={ref} className="flex flex-col gap-12 lg:gap-16">
      {groups.length > 1 && (
        <div
          role="group"
          aria-label={labels?.filterLabel ?? "Filter projects"}
          className="flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          {labels?.filterLabel && (
            <span aria-hidden="true" className="has-pointer type-caption text-muted">
              {labels.filterLabel}
            </span>
          )}
          {options.map((option) => {
            const selected = filter === option.value;
            return (
              <button
                key={option.label}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(option.value)}
                className={cn(
                  "border-b py-1 type-button transition-colors duration-(--duration-fast)",
                  selected ? "border-fg text-fg" : "border-transparent text-muted hover:text-fg",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        {visible.length} / {projects.length}
      </p>

      {visible.length ? (
        <ul className="flex flex-col gap-18">
          {visible.map((project, index) => (
            <li key={project.documentId}>
              <ProjectCard project={project} labels={labels} layout="row" headingLevel="h2" />
              {index < visible.length - 1 && <hr className="mt-18 border-line" />}
            </li>
          ))}
        </ul>
      ) : (
        <p className="type-body-lg text-muted">{labels?.emptyMessage}</p>
      )}
    </div>
  );
}
