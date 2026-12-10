import type { MetadataRoute } from "next";

import { getProjects } from "@/lib/strapi/api";
import { getSiteUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = getSiteUrl();
  const projects = await getProjects();

  return [
    { url: site, changeFrequency: "weekly", priority: 1 },
    { url: `${site}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site}/properties`, changeFrequency: "weekly", priority: 0.9 },
    ...projects.map((project) => ({
      url: `${site}/properties/${project.slug}`,
      lastModified: project.updatedAt ? new Date(project.updatedAt) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
