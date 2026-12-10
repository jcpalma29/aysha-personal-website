import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";

import { ContactPanelProvider } from "@/components/layout/ContactContext";
import { ContactPanel } from "@/components/layout/ContactPanel";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { loaderBootScript, PageLoader } from "@/components/layout/PageLoader";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { buildMetadata } from "@/lib/seo";
import { getContactSettings, getGlobal } from "@/lib/strapi/api";
import { getSiteUrl } from "@/lib/utils";

import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#16151e",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const global = await getGlobal();
  const siteName = global?.siteName ?? "AYSHA";
  return {
    metadataBase: new URL(getSiteUrl()),
    ...buildMetadata({ global, path: "/" }),
    title: { default: global?.defaultSeo?.metaTitle ?? siteName, template: `%s | ${siteName}` },
    applicationName: siteName,
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [global, contact] = await Promise.all([getGlobal(), getContactSettings()]);
  const siteName = global?.siteName ?? "AYSHA";

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: getSiteUrl(),
    description: global?.siteDescription ?? undefined,
    email: contact?.email,
    telephone: contact?.phone ?? undefined,
    address: contact?.addressLine1
      ? {
          "@type": "PostalAddress",
          addressLocality: contact.addressLine1,
          addressRegion: contact.addressLine2 ?? undefined,
        }
      : undefined,
    sameAs: contact?.socialLinks.map((social) => social.url),
  };

  return (
    <html lang="en" className={jetbrainsMono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: loaderBootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <ContactPanelProvider>
          <SmoothScroll />
          <PageLoader phrases={(global?.loaderPhrases ?? []).map((phrase) => phrase.label)} />
          <Header global={global} contact={contact} />
          <main id="main" tabIndex={-1} className="flex min-h-svh flex-col outline-none">
            {children}
          </main>
          <Footer global={global} contact={contact} />
          <ContactPanel contact={contact} global={global} />
        </ContactPanelProvider>
      </body>
    </html>
  );
}
