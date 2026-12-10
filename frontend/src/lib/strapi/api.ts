import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { StrapiError, strapiRequest } from "./client";
import {
  aboutPagePopulate,
  contactPopulate,
  globalPopulate,
  homePagePopulate,
  projectDetailPopulate,
  projectsPagePopulate,
  projectSummaryFields,
} from "./queries";
import type {
  AboutPage,
  ContactSettings,
  GlobalSettings,
  HomePage,
  Project,
  ProjectSummary,
  ProjectsPage,
  StrapiCollectionResponse,
  StrapiSingleResponse,
} from "./types";

/** Cache tags. The revalidation webhook maps Strapi model names onto these. */
export const CACHE_TAGS = {
  all: "strapi",
  global: "strapi:global",
  contact: "strapi:contact-setting",
  home: "strapi:home-page",
  about: "strapi:about-page",
  projectsPage: "strapi:projects-page",
  projects: "strapi:project",
} as const;

/**
 * Wraps a Strapi read so that failures degrade gracefully: a missing or unpublished
 * entry (404) yields `null`, and network failures are cached only briefly.
 */
async function safeRead<T>(label: string, read: () => Promise<T>): Promise<{ value: T | null; ok: boolean }> {
  try {
    return { value: await read(), ok: true };
  } catch (error) {
    if (error instanceof StrapiError && error.status === 404) return { value: null, ok: true };
    console.error(`[strapi] ${label}:`, error instanceof Error ? error.message : error);
    return { value: null, ok: false };
  }
}

function applyLifetime(ok: boolean) {
  if (ok) cacheLife("hours");
  // Failures use the short "minutes" profile so the site recovers quickly once Strapi is reachable.
  // (Profiles that expire in under five minutes would make every page dynamic at build time.)
  else cacheLife("minutes");
}

async function getSingle<T>(endpoint: string, tag: string, populate: object): Promise<T | null> {
  const { value, ok } = await safeRead(endpoint, () =>
    strapiRequest<StrapiSingleResponse<T>>(`/${endpoint}`, { query: { populate: populate as never } }),
  );
  cacheTag(CACHE_TAGS.all, tag);
  applyLifetime(ok);
  return value?.data ?? null;
}

export async function getGlobal(): Promise<GlobalSettings | null> {
  "use cache";
  return getSingle<GlobalSettings>("global", CACHE_TAGS.global, globalPopulate);
}

export async function getContactSettings(): Promise<ContactSettings | null> {
  "use cache";
  return getSingle<ContactSettings>("contact-setting", CACHE_TAGS.contact, contactPopulate);
}

export async function getHomePage(): Promise<HomePage | null> {
  "use cache";
  return getSingle<HomePage>("home-page", CACHE_TAGS.home, homePagePopulate);
}

export async function getAboutPage(): Promise<AboutPage | null> {
  "use cache";
  return getSingle<AboutPage>("about-page", CACHE_TAGS.about, aboutPagePopulate);
}

export async function getProjectsPage(): Promise<ProjectsPage | null> {
  "use cache";
  return getSingle<ProjectsPage>("projects-page", CACHE_TAGS.projectsPage, projectsPagePopulate);
}

/** All published projects, ordered by display order. One request serves every listing on the site. */
export async function getProjects(): Promise<ProjectSummary[]> {
  "use cache";
  const { value, ok } = await safeRead("projects", () =>
    strapiRequest<StrapiCollectionResponse<ProjectSummary>>("/projects", {
      query: {
        fields: [...projectSummaryFields],
        populate: { coverImage: true },
        sort: ["displayOrder:asc", "title:asc"],
        pagination: { pageSize: 100 },
      },
    }),
  );
  cacheTag(CACHE_TAGS.all, CACHE_TAGS.projects);
  applyLifetime(ok);
  return value?.data ?? [];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  const { value, ok } = await safeRead(`project:${slug}`, () =>
    strapiRequest<StrapiCollectionResponse<Project>>("/projects", {
      query: {
        filters: { slug: { $eq: slug } },
        populate: projectDetailPopulate as never,
        pagination: { pageSize: 1 },
      },
    }),
  );
  cacheTag(CACHE_TAGS.all, CACHE_TAGS.projects, `${CACHE_TAGS.projects}:${slug}`);
  applyLifetime(ok);
  return value?.data?.[0] ?? null;
}
