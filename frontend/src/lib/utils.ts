export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Splits CMS plain text into paragraphs on blank lines. */
export function toParagraphs(text: string | null | undefined): string[] {
  if (!text) return [];
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

/** Splits CMS plain text into lines (single line breaks). */
export function toLines(text: string | null | undefined): string[] {
  if (!text) return [];
  return text.split("\n");
}

export function pad2(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

export function isExternalUrl(url: string | null | undefined): boolean {
  return !!url && /^(https?:)?\/\//i.test(url);
}

export function formatMonthYear(date: string | null | undefined, locale = "en-US"): string | null {
  if (!date) return null;
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(parsed);
}

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
}
