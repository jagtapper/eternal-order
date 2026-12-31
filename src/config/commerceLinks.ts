/**
 * Public commerce destinations for the Vessel & Signal Protocol page.
 *
 * Affiliate slots fall back to official brand homepages so the page can
 * ship before partner IDs are set. Stripe, Gelato, and the simulator stay
 * unset until their env vars are real URLs; the page then shows a quiet
 * pending state instead of a dead checkout.
 *
 *   NEXT_PUBLIC_STRIPE_CODEX_URL
 *   NEXT_PUBLIC_CODEX_PRICE_USD
 *   NEXT_PUBLIC_AFFILIATE_BANYAN_URL
 *   NEXT_PUBLIC_AFFILIATE_SHILAJIT_URL
 *   NEXT_PUBLIC_AFFILIATE_MAHARISHI_URL
 *   NEXT_PUBLIC_AFFILIATE_SRISRI_URL
 *   NEXT_PUBLIC_POD_SRIYANTRA_URL
 *   NEXT_PUBLIC_POD_YUGAWHEEL_URL
 *   NEXT_PUBLIC_YUGA_SIMULATOR_URL
 */

/** Public vendor/distributor clicks stay paused until affiliate approvals land. */
export const partnerAccessPaused = false;

export const partnerKeys = [
  "banyan",
  "fullscript",
  "shilajit",
  "maharishi",
  "srisri",
  "paavani",
  "organicindia",
  "thorne",
] as const;

/** Destinations actually opened by live /protocol catalog links. */
export const linkSourceKeys = ["fullscript", "thorne"] as const;

export type LinkSourceKey = (typeof linkSourceKeys)[number];

export type PartnerKey = (typeof partnerKeys)[number];

export type PartnerLink = {
  key: PartnerKey;
  name: string;
  href: string;
};

const AFFILIATE_FALLBACKS = {
  banyan: "https://www.banyanbotanicals.com/",
  fullscript: "https://us.fullscript.com/s/pjagtap",
  shilajit: "https://www.purehimalayanshilajit.com/",
  maharishi: "https://mapi.com/",
  srisri: "https://www.srisritattva.com/",
  paavani: "https://paavaniayurveda.com/",
  organicindia: "https://us.fullscript.com/s/pjagtap",
  thorne: "https://www.thorne.com/u/eternalorder",
} as const;

function parseHttpUrl(value: string | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

function affiliateUrl(value: string | undefined, fallback: string): string {
  return parseHttpUrl(value) ?? fallback;
}

const DEFAULT_CODEX_PRICE_USD = 27;

/** Codex price in USD. Falls back to 27 when the env var is missing or invalid. */
export function codexPriceUsd(): number {
  const raw = process.env.NEXT_PUBLIC_CODEX_PRICE_USD?.trim();
  if (!raw) return DEFAULT_CODEX_PRICE_USD;
  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0) return DEFAULT_CODEX_PRICE_USD;
  return value;
}

export function formatCodexPrice(price = codexPriceUsd()): string {
  return Number.isInteger(price) ? `$${price}` : `$${price.toFixed(2)}`;
}

export const commerceLinks = {
  codex: parseHttpUrl(process.env.NEXT_PUBLIC_STRIPE_CODEX_URL),
  sriYantra: parseHttpUrl(process.env.NEXT_PUBLIC_POD_SRIYANTRA_URL),
  yugaWheel: parseHttpUrl(process.env.NEXT_PUBLIC_POD_YUGAWHEEL_URL),
  simulator: parseHttpUrl(process.env.NEXT_PUBLIC_YUGA_SIMULATOR_URL),
} as const;

export const partners: Record<PartnerKey, PartnerLink> = {
  banyan: {
    key: "banyan",
    name: "Banyan Botanicals",
    href: affiliateUrl(
      process.env.NEXT_PUBLIC_AFFILIATE_BANYAN_URL,
      AFFILIATE_FALLBACKS.banyan,
    ),
  },
  fullscript: {
    key: "fullscript",
    name: "Fullscript dispensary",
    href: AFFILIATE_FALLBACKS.fullscript,
  },
  shilajit: {
    key: "shilajit",
    name: "Pure Himalayan Shilajit",
    href: affiliateUrl(
      process.env.NEXT_PUBLIC_AFFILIATE_SHILAJIT_URL,
      AFFILIATE_FALLBACKS.shilajit,
    ),
  },
  maharishi: {
    key: "maharishi",
    name: "Maharishi Ayurveda USA",
    href: affiliateUrl(
      process.env.NEXT_PUBLIC_AFFILIATE_MAHARISHI_URL,
      AFFILIATE_FALLBACKS.maharishi,
    ),
  },
  srisri: {
    key: "srisri",
    name: "Sri Sri Tattva USA",
    href: affiliateUrl(
      process.env.NEXT_PUBLIC_AFFILIATE_SRISRI_URL,
      AFFILIATE_FALLBACKS.srisri,
    ),
  },
  paavani: {
    key: "paavani",
    name: "PAAVANI Ayurveda",
    href: AFFILIATE_FALLBACKS.paavani,
  },
  organicindia: {
    key: "organicindia",
    name: "Organic India",
    href: AFFILIATE_FALLBACKS.organicindia,
  },
  thorne: {
    key: "thorne",
    name: "Thorne dispensary",
    href: AFFILIATE_FALLBACKS.thorne,
  },
};

/**
 * Append protocol-page campaign params without dropping an existing query.
 * Returns an empty string when the base is missing or not an http(s) URL,
 * so callers can render a pending state.
 */
export function buildTrackedUrl(
  baseUrl: string,
  protocolId: string,
  lens: string,
): string {
  const trimmed = baseUrl.trim();
  if (!trimmed) return "";

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return "";
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return "";

  url.searchParams.set("utm_source", "eternalorder");
  url.searchParams.set("utm_medium", "protocol_page");
  url.searchParams.set("utm_content", `${protocolId}_${lens}`);

  return url.toString();
}
