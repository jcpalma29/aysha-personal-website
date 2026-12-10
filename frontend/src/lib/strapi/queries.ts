/**
 * Explicit populate definitions for every Strapi request (Strapi v5 populates nothing by default).
 */

const link = { populate: "*" } as const;
const seo = { populate: { metaImage: true } } as const;
const companyValues = { populate: { items: true, backgroundImage: true, link: true } } as const;
const imageText = { populate: { image: true, link: true } } as const;
const cta = { populate: { link: true, backgroundImage: true } } as const;

export const globalPopulate = {
  defaultSeo: seo,
  headerNavigation: link,
  headerCta: link,
  loaderPhrases: true,
  footerCta: link,
  footerNavigation: link,
};

export const contactPopulate = {
  socialLinks: true,
  roles: true,
  panelBackground: true,
};

export const homePagePopulate = {
  hero: { populate: { image: true, link: true } },
  intro: imageText,
  projectsHeading: true,
  projectsLink: true,
  approach: companyValues,
  seo,
};

export const aboutPagePopulate = {
  marqueeImages: true,
  background: imageText,
  missionVision: companyValues,
  approach: companyValues,
  values: companyValues,
  cta,
  seo,
};

export const projectsPagePopulate = { seo };

export const projectSummaryFields = [
  "title",
  "slug",
  "shortDescription",
  "location",
  "projectStatus",
  "category",
  "completionDate",
  "featured",
  "displayOrder",
  "updatedAt",
] as const;

export const projectDetailPopulate = {
  coverImage: true,
  heroImage: true,
  gallery: true,
  specifications: true,
  architecturalDetails: true,
  seo,
  relatedProjects: {
    fields: [...projectSummaryFields],
    populate: { coverImage: true },
  },
  sections: {
    on: {
      "sections.rich-text": true,
      "sections.image-text": imageText,
      "sections.image-gallery": { populate: { images: true } },
      "sections.statistics": { populate: { items: true } },
      "sections.cta": cta,
      "sections.company-values": companyValues,
    },
  },
};
