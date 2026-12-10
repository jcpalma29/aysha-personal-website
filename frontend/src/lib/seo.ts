import type { Metadata } from "next";

import type { GlobalSettings, Seo, StrapiMedia } from "@/lib/strapi/types";
import { getSiteUrl } from "@/lib/utils";

interface BuildMetadataInput {
  seo?: Seo | null;
  global?: GlobalSettings | null;
  path: string;
  fallbackTitle?: string | null;
  fallbackDescription?: string | null;
  fallbackImage?: StrapiMedia | null;
}

/** Merges page SEO with the global defaults from Strapi. */
export function buildMetadata({
  seo,
  global,
  path,
  fallbackTitle,
  fallbackDescription,
  fallbackImage,
}: BuildMetadataInput): Metadata {
  const defaults = global?.defaultSeo;
  const title = seo?.metaTitle ?? fallbackTitle ?? defaults?.metaTitle ?? global?.siteName ?? undefined;
  const description =
    seo?.metaDescription ?? fallbackDescription ?? defaults?.metaDescription ?? global?.siteDescription ?? undefined;
  const image = seo?.metaImage ?? fallbackImage ?? defaults?.metaImage ?? null;
  const canonical = seo?.canonicalUrl ?? `${getSiteUrl()}${path === "/" ? "" : path}`;
  const noIndex = seo?.noIndex ?? false;

  return {
    title: title ? { absolute: title } : undefined,
    description,
    keywords: seo?.keywords ?? defaults?.keywords ?? undefined,
    alternates: { canonical },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      url: canonical,
      siteName: global?.siteName ?? undefined,
      title,
      description,
      images: image
        ? [
            {
              url: image.url,
              width: image.width ?? undefined,
              height: image.height ?? undefined,
              alt: image.alternativeText ?? "",
            },
          ]
        : undefined,
    },
  };
}
