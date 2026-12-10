/**
 * Types mirroring the Strapi v5 content model in /cms/src.
 * Strapi v5 returns flattened documents (no `data.attributes` nesting).
 */

export interface StrapiImageFormat {
  url: string;
  width: number;
  height: number;
}

export interface StrapiMedia {
  id: number;
  documentId: string;
  url: string;
  alternativeText: string | null;
  caption: string | null;
  width: number | null;
  height: number | null;
  mime: string;
  formats?: Partial<Record<"thumbnail" | "small" | "medium" | "large", StrapiImageFormat>> | null;
}

export interface LinkItem {
  id: number;
  label: string;
  url: string | null;
  opensContactPanel: boolean | null;
  presetRole: string | null;
  isExternal: boolean | null;
}

export interface SocialLink {
  id: number;
  platform: "instagram" | "linkedin" | "facebook" | "youtube" | "other";
  label: string;
  url: string;
}

export interface Seo {
  metaTitle: string | null;
  metaDescription: string | null;
  metaImage: StrapiMedia | null;
  canonicalUrl: string | null;
  keywords: string | null;
  noIndex: boolean | null;
}

export interface SectionHeading {
  eyebrow: string | null;
  heading: string;
  description: string | null;
}

export interface ValueItem {
  id: number;
  title: string;
  description: string | null;
}

export interface StatItem {
  id: number;
  value: string;
  label: string;
  description: string | null;
}

export interface OptionItem {
  id: number;
  label: string;
}

export interface Specification {
  id: number;
  label: string;
  value: string;
}

/* ---------- Blocks (rich text) ---------- */

export interface BlockText {
  type: "text";
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  code?: boolean;
}

export interface BlockLink {
  type: "link";
  url: string;
  children: BlockText[];
}

export type BlockInline = BlockText | BlockLink;

export type BlockNode =
  | { type: "paragraph"; children: BlockInline[] }
  | { type: "heading"; level: 1 | 2 | 3 | 4 | 5 | 6; children: BlockInline[] }
  | { type: "quote"; children: BlockInline[] }
  | { type: "code"; children: BlockText[] }
  | { type: "list"; format: "ordered" | "unordered"; children: { type: "list-item"; children: BlockInline[] }[] }
  | { type: "image"; image: { url: string; alternativeText?: string | null; width?: number; height?: number } };

/* ---------- Section components ---------- */

export interface HeroSection {
  eyebrow: string | null;
  heading: string | null;
  supportingText: string | null;
  image: StrapiMedia | null;
  link: LinkItem | null;
}

export interface ImageTextSection {
  __component?: "sections.image-text";
  id?: number;
  eyebrow: string | null;
  heading: string | null;
  body: string | null;
  image: StrapiMedia | null;
  imagePosition: "left" | "right" | null;
  link: LinkItem | null;
}

export interface RichTextSection {
  __component: "sections.rich-text";
  id: number;
  heading: string | null;
  body: BlockNode[] | null;
}

export interface ImageGallerySection {
  __component: "sections.image-gallery";
  id: number;
  heading: string | null;
  images: StrapiMedia[] | null;
  layout: "trio" | "full" | "grid" | null;
}

export interface StatisticsSection {
  __component: "sections.statistics";
  id: number;
  heading: string | null;
  description: string | null;
  items: StatItem[];
}

export interface CtaSection {
  __component?: "sections.cta";
  id?: number;
  heading: string;
  description: string | null;
  link: LinkItem | null;
  backgroundImage: StrapiMedia | null;
}

export interface CompanyValuesSection {
  __component?: "sections.company-values";
  id?: number;
  eyebrow: string | null;
  heading: string | null;
  description: string | null;
  items: ValueItem[];
  backgroundImage: StrapiMedia | null;
  link: LinkItem | null;
}

export type FlexibleSection =
  | RichTextSection
  | (ImageTextSection & { __component: "sections.image-text"; id: number })
  | ImageGallerySection
  | StatisticsSection
  | (CtaSection & { __component: "sections.cta"; id: number })
  | (CompanyValuesSection & { __component: "sections.company-values"; id: number });

/* ---------- Single types ---------- */

export interface GlobalSettings {
  siteName: string;
  siteTagline: string | null;
  siteDescription: string | null;
  defaultSeo: Seo | null;
  skipLinkLabel: string | null;
  menuLabel: string | null;
  closeLabel: string | null;
  headerNavigation: LinkItem[];
  headerCta: LinkItem | null;
  loaderPhrases: OptionItem[];
  footerHeading: string | null;
  footerCta: LinkItem | null;
  footerNavigation: LinkItem[];
  footerLocation: string | null;
  copyrightText: string | null;
  backToTopLabel: string | null;
  notFoundHeading: string | null;
  notFoundText: string | null;
  notFoundLinkLabel: string | null;
}

export interface ContactSettings {
  email: string;
  phone: string | null;
  locationLabel: string | null;
  timezone: string | null;
  timezoneLabel: string | null;
  addressLine1: string | null;
  addressLine2: string | null;
  socialLinks: SocialLink[];
  panelTitle: string | null;
  panelDescription: string | null;
  panelBackground: StrapiMedia | null;
  firstNameLabel: string | null;
  lastNameLabel: string | null;
  emailLabel: string | null;
  roleLabel: string | null;
  rolePlaceholder: string | null;
  roles: OptionItem[];
  messageLabel: string | null;
  submitLabel: string | null;
  submittingLabel: string | null;
  successMessage: string | null;
  errorMessage: string | null;
  validationMessage: string | null;
  mailLabel: string | null;
  socialsLabel: string | null;
  tagline: string | null;
  copiedLabel: string | null;
}

export interface HomePage {
  hero: HeroSection | null;
  intro: ImageTextSection | null;
  projectsHeading: SectionHeading | null;
  projectsLink: LinkItem | null;
  projectsCounterLabel: string | null;
  approach: CompanyValuesSection | null;
  seo: Seo | null;
}

export interface AboutPage {
  heroHeading: string;
  heroDescription: string | null;
  marqueeImages: StrapiMedia[] | null;
  background: ImageTextSection | null;
  missionVision: CompanyValuesSection | null;
  approach: CompanyValuesSection | null;
  values: CompanyValuesSection | null;
  cta: CtaSection | null;
  seo: Seo | null;
}

export interface ProjectsPage {
  heading: string;
  description: string | null;
  filterLabel: string | null;
  allFilterLabel: string | null;
  emptyMessage: string | null;
  statusLabel: string | null;
  locationLabel: string | null;
  categoryLabel: string | null;
  completionLabel: string | null;
  viewProjectLabel: string | null;
  overviewHeading: string | null;
  specificationsHeading: string | null;
  detailsHeading: string | null;
  relatedHeading: string | null;
  previousLabel: string | null;
  nextLabel: string | null;
  backLabel: string | null;
  seo: Seo | null;
}

/* ---------- Collection types ---------- */

export interface ProjectSummary {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  shortDescription: string;
  coverImage: StrapiMedia | null;
  location: string | null;
  projectStatus: string | null;
  category: string | null;
  completionDate: string | null;
  featured: boolean | null;
  displayOrder: number | null;
  updatedAt?: string;
}

export interface Project extends ProjectSummary {
  introduction: string | null;
  description: BlockNode[] | null;
  heroImage: StrapiMedia | null;
  gallery: StrapiMedia[] | null;
  specifications: Specification[];
  architecturalDetails: Specification[];
  sections: FlexibleSection[];
  relatedProjects: ProjectSummary[];
  seo: Seo | null;
}

export interface StrapiCollectionResponse<T> {
  data: T[];
  meta: { pagination?: { page: number; pageSize: number; pageCount: number; total: number } };
}

export interface StrapiSingleResponse<T> {
  data: T | null;
  meta: Record<string, unknown>;
}
