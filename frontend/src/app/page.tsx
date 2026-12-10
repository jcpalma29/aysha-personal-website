import type { Metadata } from "next";

import { HomePageContent } from "@/components/home/HomePageContent";
import { buildMetadata } from "@/lib/seo";
import { getGlobal, getHomePage } from "@/lib/strapi/api";

export async function generateMetadata(): Promise<Metadata> {
  const [home, global] = await Promise.all([getHomePage(), getGlobal()]);
  return buildMetadata({ seo: home?.seo, global, path: "/" });
}

export default function HomePage() {
  return <HomePageContent />;
}
