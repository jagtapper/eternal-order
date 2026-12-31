import { site } from "@/lib/site";

const PREVIEW_HOST =
  /^(deploy-preview-\d+--eternal-order|eternal-order)\.netlify\.app$/i;

function stripTrailingSlash(url: string) {
  return url.replace(/\/$/, "");
}

function firstHeaderValue(value: string | null) {
  return value?.split(",")[0]?.trim() ?? "";
}

/** Build-time origin for static metadata. Preview deploys must not inherit production. */
export function metadataBaseFromEnv() {
  const prime = process.env.DEPLOY_PRIME_URL;
  if (
    prime &&
    (process.env.CONTEXT === "deploy-preview" ||
      process.env.CONTEXT === "branch-deploy" ||
      /deploy-preview-\d+--eternal-order\.netlify\.app/.test(prime))
  ) {
    return stripTrailingSlash(prime);
  }
  return site.url;
}

/**
 * Request-time origin for dynamic pages. Netlify functions may omit CONTEXT,
 * so a known preview host wins over the production site URL.
 */
export function metadataBaseFromRequest(
  hostHeader: string | null,
  protoHeader: string | null,
) {
  const host = firstHeaderValue(hostHeader);
  if (PREVIEW_HOST.test(host) || host.startsWith("localhost")) {
    const proto =
      firstHeaderValue(protoHeader) ||
      (host.startsWith("localhost") ? "http" : "https");
    return `${proto}://${host}`;
  }
  return metadataBaseFromEnv();
}
