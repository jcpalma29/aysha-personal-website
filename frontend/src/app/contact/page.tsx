import type { Metadata } from "next";

import { HomePageContent } from "@/components/home/HomePageContent";
import { OpenContactPanel } from "@/components/layout/OpenContactPanel";
import { buildMetadata } from "@/lib/seo";
import { getContactSettings, getGlobal } from "@/lib/strapi/api";

export async function generateMetadata(): Promise<Metadata> {
  const [global, contact] = await Promise.all([getGlobal(), getContactSettings()]);
  const siteName = global?.siteName ?? "AYSHA";
  return buildMetadata({
    global,
    path: "/contact",
    fallbackTitle: `Contact | ${siteName}`,
    fallbackDescription: contact?.panelDescription?.split("\n")[0] ?? undefined,
  });
}

/** Shareable contact URL: renders the home page with the contact panel open, as on the reference site. */
export default function ContactPage() {
  return (
    <>
      <HomePageContent />
      <OpenContactPanel />
    </>
  );
}
