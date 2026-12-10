import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { CmsLink } from "@/components/ui/CmsLink";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { MediaImage } from "@/components/ui/MediaImage";
import { RevealText } from "@/components/ui/RevealText";
import type { HeroSection } from "@/lib/strapi/types";

import { HeroWordmark } from "./HeroWordmark";

export function HomeHero({ hero, siteName }: { hero: HeroSection | null; siteName: string }) {
  if (!hero) return null;

  return (
    <section
      data-theme="dark"
      data-nav-theme="dark"
      className="relative -mt-(--spacing-nav) flex min-h-svh flex-col overflow-hidden pt-[calc(var(--spacing-nav)+0.5rem)] pb-6"
    >
      <div className="absolute inset-0">
        <MediaImage media={hero.image} sizes="100vw" priority />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-midnight/35 via-midnight/20 to-midnight/70"
        />
      </div>
      <BackgroundGrid />
      <ImageReveal onLoad columns={7} />

      <div className="container-site relative z-[3] flex flex-1 flex-col justify-end gap-10">
        <HeroWordmark siteName={siteName} />

        <div className="grid-site gap-y-6">
          {hero.eyebrow && (
            <div className="col-span-12 max-w-[50ch] sm:col-span-7 md:col-span-5 lg:col-span-4">
              <RevealText as="h1" onLoad className="type-caption">
                {hero.eyebrow}
              </RevealText>
            </div>
          )}
          {hero.supportingText && (
            <div className="col-span-12 max-w-[40ch] sm:col-span-5 md:col-span-4 lg:col-span-3">
              <RevealText onLoad delay={0.15} className="type-caption">
                {hero.supportingText}
              </RevealText>
            </div>
          )}
          <div className="col-span-12 pt-8 sm:pt-4">
            <CmsLink link={hero.link} variant="button-small" />
          </div>
        </div>
      </div>
    </section>
  );
}
