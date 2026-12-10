import type { Metadata } from "next";

import { AboutHero } from "@/components/about/AboutHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { EmptyState } from "@/components/sections/EmptyState";
import { ImageTextBlock } from "@/components/sections/ImageTextBlock";
import { ValuesFeature } from "@/components/sections/ValuesFeature";
import { ValuesList } from "@/components/sections/ValuesList";
import { buildMetadata } from "@/lib/seo";
import { getAboutPage, getGlobal } from "@/lib/strapi/api";

export async function generateMetadata(): Promise<Metadata> {
  const [about, global] = await Promise.all([getAboutPage(), getGlobal()]);
  return buildMetadata({ seo: about?.seo, global, path: "/about", fallbackTitle: about?.heroHeading });
}

export default async function AboutPage() {
  const about = await getAboutPage();
  if (!about) return <EmptyState />;

  return (
    <>
      <AboutHero
        heroHeading={about.heroHeading}
        heroDescription={about.heroDescription}
        marqueeImages={about.marqueeImages}
      />
      <ImageTextBlock section={about.background} />
      <ValuesList section={about.missionVision} variant="statements" />
      <ValuesFeature section={about.approach} />
      <ValuesList section={about.values} />
      <CtaBanner cta={about.cta} />
    </>
  );
}
