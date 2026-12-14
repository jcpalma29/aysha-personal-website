import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { CmsLink } from "@/components/ui/CmsLink";
import { Logo } from "@/components/ui/Logo";
import type { ContactSettings, GlobalSettings } from "@/lib/strapi/types";
import { toLines } from "@/lib/utils";

import { CopyText } from "./CopyText";
import { BackToTop, CurrentYear, FooterParallax } from "./FooterClient";
import { PoweredBy } from "./PoweredBy";

interface FooterProps {
  global: GlobalSettings | null;
  contact: ContactSettings | null;
}

export function Footer({ global, contact }: FooterProps) {
  const siteName = global?.siteName ?? "AYSHA";

  return (
    <footer data-theme="dark" className="relative">
      <FooterParallax>
        <div
          data-footer-inner=""
          className="relative flex h-[min(50rem,100svh)] flex-col pt-6 pb-4 md:h-[min(50rem,80svh)] lg:h-[min(57.5rem,100svh)] lg:pt-9"
        >
          <BackgroundGrid />
          <div className="container-site relative z-[1] flex flex-1 flex-col justify-between gap-4 md:gap-32 lg:gap-16">
            <div className="grid-site gap-y-10">
              <div className="col-span-12 flex max-w-[70ch] flex-col items-start gap-6 md:col-span-6 lg:col-span-7 lg:gap-8">
                {global?.footerHeading && <h2 className="type-h2">{global.footerHeading}</h2>}
                <CmsLink link={global?.footerCta} />
              </div>
              <ul className="col-span-3 hidden flex-col gap-1 md:col-span-3 md:flex">
                {contact?.email && (
                  <li>
                    <CopyText value={contact.email} copiedLabel={contact.copiedLabel} className="type-nav" />
                  </li>
                )}
              </ul>
              <p className="col-span-2 hidden type-nav md:col-span-3 md:block lg:col-span-2">
                {contact?.locationLabel}
              </p>
            </div>

            <div className="grid-site gap-y-10">
              <nav aria-label="Footer" className="col-span-12 md:col-span-6 lg:col-span-7">
                <ul className="flex flex-col gap-1">
                  {global?.footerNavigation.map((item) => (
                    <li key={item.id}>
                      <CmsLink link={item} variant="nav" className="type-h4" />
                    </li>
                  ))}
                </ul>
              </nav>
              <ul className="col-span-6 flex flex-col gap-1 md:col-span-3">
                {contact?.socialLinks.map((social) => (
                  <li key={social.id}>
                    <a href={social.url} target="_blank" rel="noopener noreferrer" className="group type-nav">
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="col-span-6 flex flex-col gap-1 md:hidden">
                {contact?.email && (
                  <CopyText value={contact.email} copiedLabel={contact.copiedLabel} className="type-nav" />
                )}
                {toLines(global?.footerLocation).map((line) => (
                  <p key={line} className="type-nav">
                    {line}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 md:gap-0">
              <div className="relative z-[1] -mx-3 grid grid-cols-6 md:translate-y-4 md:flex md:justify-end">
                <PoweredBy className="col-start-6 flex justify-self-center md:translate-x-5" />
              </div>
              <Logo title={siteName} className="w-full" />
            </div>
          </div>
        </div>
        <div
          data-footer-shade=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-midnight opacity-0"
        />
      </FooterParallax>

      <div className="border-t border-line py-4">
        <div className="container-site flex items-center justify-between gap-6">
          <p className="type-micro">
            © <CurrentYear /> {global?.copyrightText}
          </p>
          <BackToTop label={global?.backToTopLabel ?? "Back to top"} />
        </div>
      </div>
    </footer>
  );
}
