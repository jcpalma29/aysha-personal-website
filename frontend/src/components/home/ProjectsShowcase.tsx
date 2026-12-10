"use client";

import { useRef, useState } from "react";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { CmsLink } from "@/components/ui/CmsLink";
import { RevealText } from "@/components/ui/RevealText";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { LinkItem, ProjectsPage, ProjectSummary, SectionHeading } from "@/lib/strapi/types";
import { cn, pad2 } from "@/lib/utils";

interface ProjectsShowcaseProps {
  heading: SectionHeading | null;
  link: LinkItem | null;
  counterLabel: string | null;
  projects: ProjectSummary[];
  totalProjects: number;
  labels: ProjectsPage | null;
}

/**
 * Featured projects with a sticky header. As each card crosses the viewport centre,
 * the "In view" counter rolls to its index.
 */
export function ProjectsShowcase({
  heading,
  link,
  counterLabel,
  projects,
  totalProjects,
  labels,
}: ProjectsShowcaseProps) {
  const ref = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]", ref.current);
      const reduce = prefersReducedMotion();

      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (!self.isActive) return;
            setActive(index);
            if (!reduce && counterRef.current) {
              gsap.fromTo(
                counterRef.current,
                { yPercent: self.direction > 0 ? 100 : -100 },
                { yPercent: 0, duration: 0.6, ease: "aysha" },
              );
            }
          },
        });
      });
    },
    { scope: ref, dependencies: [projects.length] },
  );

  if (!projects.length) return null;

  return (
    <section ref={ref} data-theme="light" className="relative section-pad">
      <BackgroundGrid />
      <div className="container-site relative z-[1]">
        <div className="grid-site gap-y-16">
          <div className="col-span-12 lg:col-span-5">
            <div className="flex flex-col gap-8 lg:sticky lg:top-[calc(var(--spacing-nav)+2rem)] lg:min-h-[calc(100svh-var(--spacing-nav)-4rem)] lg:justify-between">
              <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end lg:flex-col lg:items-start">
                <div className="flex max-w-[45ch] flex-col gap-2">
                  {heading?.heading && (
                    <RevealText as="h2" className="type-h2">
                      {heading.heading}
                    </RevealText>
                  )}
                  {heading?.description && <p className="text-muted">{heading.description}</p>}
                </div>
                <CmsLink link={link} />
              </div>

              <div className="hidden flex-col gap-1 lg:flex" aria-live="polite">
                <p className="type-caption text-muted">{counterLabel}</p>
                <p className="flex items-baseline type-h3">
                  <span className="inline-flex mask-reveal">
                    <span ref={counterRef} className="inline-block tabular-nums">
                      {pad2(active + 1)}
                    </span>
                  </span>
                  <span className="text-muted tabular-nums">/{pad2(totalProjects)}</span>
                </p>
                <p className="mask-reveal type-caption">{projects[active]?.title}</p>
              </div>
            </div>
          </div>

          <div className="col-span-12 flex flex-col gap-18 lg:col-span-6 lg:col-start-7">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.documentId}
                project={project}
                labels={labels}
                className={cn(index % 2 === 1 && "lg:ml-[16.66%]")}
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
