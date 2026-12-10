import "server-only";

type QueryValue = string | number | boolean | null | undefined | QueryObject | QueryValue[];
interface QueryObject {
  [key: string]: QueryValue;
}

/** Generous enough for a Strapi Cloud project that is waking from sleep (Starter plan). */
const REQUEST_TIMEOUT_MS = 30_000;

export class StrapiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "StrapiError";
  }
}

export function getStrapiUrl(): string {
  return (process.env.STRAPI_URL ?? "http://localhost:1337").replace(/\/+$/, "");
}

/** Serialises nested objects into Strapi's bracket query syntax (populate[hero][populate][0]=image). */
export function toQueryString(params: QueryObject): string {
  const parts: string[] = [];

  const walk = (value: QueryValue, key: string) => {
    if (value === undefined || value === null) return;
    if (Array.isArray(value)) {
      value.forEach((item, index) => walk(item, `${key}[${index}]`));
    } else if (typeof value === "object") {
      Object.entries(value).forEach(([childKey, childValue]) => walk(childValue, `${key}[${childKey}]`));
    } else {
      parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
    }
  };

  Object.entries(params).forEach(([key, value]) => walk(value, key));
  return parts.join("&");
}

interface StrapiRequestOptions {
  method?: "GET" | "POST";
  body?: unknown;
  token?: string;
  query?: QueryObject;
}

/**
 * Low-level request helper. Tokens stay on the server: this module is `server-only`
 * and never reads NEXT_PUBLIC_* variables.
 */
export async function strapiRequest<T>(path: string, options: StrapiRequestOptions = {}): Promise<T> {
  const { method = "GET", body, query, token = process.env.STRAPI_API_TOKEN } = options;
  const qs = query ? toQueryString(query) : "";
  const url = `${getStrapiUrl()}/api${path}${qs ? `?${qs}` : ""}`;

  const headers: HeadersInit = { Accept: "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  const response = await fetch(url, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    let detail = response.statusText;
    try {
      const payload = (await response.json()) as { error?: { message?: string } };
      detail = payload.error?.message ?? detail;
    } catch {
      /* non-JSON error body */
    }
    throw new StrapiError(`Strapi ${method} ${path} failed (${response.status}): ${detail}`, response.status);
  }

  return absolutizeMedia((await response.json()) as T);
}

/** Resolves relative media URLs (local uploads provider) to absolute URLs. Only touches media objects. */
export function resolveMediaUrl(url: string): string {
  if (/^https?:\/\//i.test(url) || url.startsWith("//")) return url;
  const base = (process.env.STRAPI_MEDIA_URL ?? getStrapiUrl()).replace(/\/+$/, "");
  return `${base}${url.startsWith("/") ? "" : "/"}${url}`;
}

function absolutizeMedia<T>(value: T): T {
  if (Array.isArray(value)) return value.map(absolutizeMedia) as T;
  if (!value || typeof value !== "object") return value;

  const record = value as Record<string, unknown>;
  const isMedia = typeof record.url === "string" && typeof record.mime === "string";
  const out: Record<string, unknown> = {};

  for (const [key, child] of Object.entries(record)) {
    if (isMedia && key === "url") out[key] = resolveMediaUrl(child as string);
    else if (isMedia && key === "formats" && child && typeof child === "object") {
      out[key] = Object.fromEntries(
        Object.entries(child as Record<string, { url: string }>).map(([name, format]) => [
          name,
          { ...format, url: resolveMediaUrl(format.url) },
        ]),
      );
    } else out[key] = absolutizeMedia(child);
  }
  return out as T;
}
