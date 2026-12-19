import { site } from "@/lib/site";

/** Machine surfaces and crawlers must never see a localhost origin. */
export function canonicalSiteUrl() {
  return site.url.includes("localhost") ? "https://eternalorder.org" : site.url;
}

export function absoluteUrl(path: string) {
  const base = canonicalSiteUrl().replace(/\/$/, "");
  if (!path) return base;
  return path.startsWith("http") ? path : `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
