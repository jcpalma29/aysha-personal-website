import type { Metadata } from "next";

import { ProjectsIndex } from "@/components/projects/ProjectsIndex";
import { EmptyState } from "@/components/sections/EmptyState";
import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { RevealText } from "@/components/ui/RevealText";
import { buildMetadata } from "@/lib/seo";
import { getGlobal, getProjects, getProjectsPage } from "@/lib/strapi/api";

export async function generateMetadata(): Promise<Metadata> {
  const [page, global] = await Promise.all([getProjectsPage(), getGlobal()]);
  return buildMetadata({ seo: page?.seo, global, path: "/properties", fallbackTitle: page?.heading });
}

export default async function ProjectsPage() {
  const [page, projects] = await Promise.all([getProjectsPage(), getProjects()]);
  if (!page) return <EmptyState />;

  return (
    <section data-theme="light" className="relative pt-16 pb-(--spacing-section) md:pt-24">
      <BackgroundGrid />
      <div className="container-site relative z-[1] flex flex-col gap-16 lg:gap-24">
        <header className="grid-site gap-y-6">
          <RevealText as="h1" onLoad className="col-span-12 type-h1 lg:col-span-8">
            {page.heading}
          </RevealText>
          {page.description && (
            <p className="col-span-12 text-muted md:col-span-8 lg:col-span-4 lg:col-start-9 lg:self-end">
              {page.description}
            </p>
          )}
        </header>
        <ProjectsIndex projects={projects} labels={page} />
      </div>
    </section>
  );
}
