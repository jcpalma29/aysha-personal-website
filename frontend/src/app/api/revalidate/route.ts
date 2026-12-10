import { timingSafeEqual } from "node:crypto";

import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

import { CACHE_TAGS } from "@/lib/strapi/api";

/** Strapi model name (webhook `model` field) → cache tag. */
const MODEL_TAGS: Record<string, string> = {
  global: CACHE_TAGS.global,
  "contact-setting": CACHE_TAGS.contact,
  "home-page": CACHE_TAGS.home,
  "about-page": CACHE_TAGS.about,
  "projects-page": CACHE_TAGS.projectsPage,
  project: CACHE_TAGS.projects,
};

/** Models that never feed the public site. */
const IGNORED_MODELS = new Set(["contact-submission"]);

function secretMatches(provided: string | null): boolean {
  const expected = process.env.STRAPI_WEBHOOK_SECRET;
  if (!expected || !provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * On-demand revalidation endpoint for Strapi webhooks.
 * Configure the webhook with the header `x-webhook-secret: <STRAPI_WEBHOOK_SECRET>`
 * (an `Authorization: Bearer <secret>` header is also accepted).
 */
export async function POST(request: NextRequest) {
  const bearer = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? null;
  if (!secretMatches(request.headers.get("x-webhook-secret") ?? bearer)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  let payload: { event?: string; model?: string; entry?: { slug?: unknown } } = {};
  try {
    payload = await request.json();
  } catch {
    /* an empty body revalidates everything */
  }

  const model = payload.model ?? "";
  if (IGNORED_MODELS.has(model)) return NextResponse.json({ ok: true, revalidated: [] });

  const tags = new Set<string>();
  const tag = MODEL_TAGS[model];
  if (tag) {
    tags.add(tag);
    if (model === "project" && typeof payload.entry?.slug === "string")
      tags.add(`${CACHE_TAGS.projects}:${payload.entry.slug}`);
  } else {
    // Media library changes and unknown models can affect any page.
    tags.add(CACHE_TAGS.all);
  }

  for (const value of tags) revalidateTag(value, { expire: 0 });

  return NextResponse.json({ ok: true, revalidated: [...tags], now: Date.now() });
}
