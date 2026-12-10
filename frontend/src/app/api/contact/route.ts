import { createHash } from "node:crypto";

import { NextResponse, type NextRequest } from "next/server";

import { rateLimit } from "@/lib/contact/rate-limit";
import { validateContact } from "@/lib/contact/validation";
import { strapiRequest } from "@/lib/strapi/client";
import { getContactSettings } from "@/lib/strapi/api";

const MAX_BODY_BYTES = 20_000;
const MIN_FILL_TIME_MS = 3_000;
const RATE_LIMIT = { requests: 5, windowMs: 10 * 60 * 1000 };

function json(status: number, body: Record<string, unknown>, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

function hashIp(ip: string): string {
  return createHash("sha256")
    .update(`${process.env.CONTACT_IP_SALT ?? process.env.STRAPI_WEBHOOK_SECRET ?? "aysha"}:${ip}`)
    .digest("hex");
}

/** Rejects cross-site form posts: the Origin header, when present, must match this host. */
function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

/**
 * Receives the contact form, validates it, applies spam protection and rate limiting,
 * then stores it in Strapi's Contact Submissions collection with a create-only token.
 */
export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return json(403, { ok: false, error: "forbidden" });

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return json(413, { ok: false, error: "too_large" });

  const ip = clientIp(request);
  const ipHash = hashIp(ip);
  const limit = rateLimit(`contact:${ipHash}`, RATE_LIMIT.requests, RATE_LIMIT.windowMs);
  if (!limit.allowed)
    return json(429, { ok: false, error: "rate_limited" }, { "Retry-After": String(limit.retryAfter) });

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: "too_large" });
    body = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("invalid");
  } catch {
    return json(400, { ok: false, error: "invalid_body" });
  }

  // Spam traps: a filled honeypot or an implausibly fast submission is acknowledged but discarded.
  const startedAt = Number(body.startedAt);
  const tooFast = !Number.isFinite(startedAt) || startedAt <= 0 || Date.now() - startedAt < MIN_FILL_TIME_MS;
  if ((typeof body.company === "string" && body.company.trim() !== "") || tooFast) {
    return json(200, { ok: true });
  }

  const settings = await getContactSettings();
  const allowedRoles = settings?.roles.map((role) => role.label) ?? [];
  const { data, valid, errors } = validateContact(body, allowedRoles);
  if (!valid) return json(422, { ok: false, error: "validation", fields: Object.keys(errors) });

  const token = process.env.STRAPI_CONTACT_API_TOKEN;
  if (!token) {
    console.error("[contact] STRAPI_CONTACT_API_TOKEN is not configured.");
    return json(503, { ok: false, error: "unavailable" });
  }

  const sourcePage =
    typeof body.sourcePage === "string" && body.sourcePage.startsWith("/") ? body.sourcePage.slice(0, 200) : null;

  try {
    await strapiRequest("/contact-submissions", {
      method: "POST",
      token,
      body: {
        data: {
          ...data,
          sourcePage,
          ipHash,
          userAgent: request.headers.get("user-agent")?.slice(0, 255) ?? null,
        },
      },
    });
  } catch (error) {
    console.error("[contact] Failed to store submission:", error instanceof Error ? error.message : error);
    return json(502, { ok: false, error: "upstream" });
  }

  return json(201, { ok: true });
}
