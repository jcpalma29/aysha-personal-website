import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PLACEHOLDER_SLUG, ProjectDetail } from "@/components/projects/ProjectDetail";
import { buildMetadata } from "@/lib/seo";
import { getGlobal, getProjectBySlug, getProjects } from "@/lib/strapi/api";

/** Falls back to a placeholder when Strapi is unreachable at build time; new slugs still render on request. */
export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.length ? projects.map((project) => ({ slug: project.slug })) : [{ slug: PLACEHOLDER_SLUG }];
}

export async function generateMetadata({ params }: PageProps<"/properties/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [project, global] = await Promise.all([getProjectBySlug(slug), getGlobal()]);
  // Resolving here (before the page streams) lets unknown slugs respond with a real 404 status.
  if (!project) notFound();

  const metadata = buildMetadata({
    seo: project.seo,
    global,
    path: `/properties/${project.slug}`,
    fallbackTitle: project.title,
    fallbackDescription: project.shortDescription,
    fallbackImage: project.heroImage ?? project.coverImage,
  });
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" } };
}

export default function ProjectPage({ params }: PageProps<"/properties/[slug]">) {
  return (
    <Suspense fallback={<div aria-hidden="true" className="min-h-svh" />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}
