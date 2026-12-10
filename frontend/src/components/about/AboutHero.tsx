import { ImageMarquee } from "@/components/about/ImageMarquee";
import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { RevealText } from "@/components/ui/RevealText";
import type { AboutPage } from "@/lib/strapi/types";
import { toParagraphs } from "@/lib/utils";

type AboutHeroProps = Pick<AboutPage, "heroHeading" | "heroDescription" | "marqueeImages">;

/** Dark opening section: statement heading, supporting copy and the image marquee. */
export function AboutHero({ heroHeading, heroDescription, marqueeImages }: AboutHeroProps) {
  return (
    <section data-theme="dark" data-nav-theme="dark" className="relative -mt-nav pt-nav">
      <BackgroundGrid />
      <div className="container-site relative z-[1] pt-16 pb-12 md:pt-24 lg:pb-16">
        <div className="grid-site gap-y-10">
          <RevealText as="h1" onLoad className="col-span-12 type-h1 lg:col-span-9">
            {heroHeading}
          </RevealText>
          <div className="col-span-12 flex flex-col gap-4 text-muted md:col-span-8 md:col-start-5 lg:col-span-5 lg:col-start-8">
            {toParagraphs(heroDescription).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
      <div className="relative z-[1] pb-(--spacing-section)">
        <ImageMarquee images={marqueeImages ?? []} />
      </div>
    </section>
  );
}
