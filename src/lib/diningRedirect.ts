import metroDetroitDining from "@/data/dining/metro-detroit.json";

const TOKEN_PATTERN = /^[A-Za-z0-9_-]+$/;
const GA4_TIMEOUT_MS = 800;

type DiningVenue = (typeof metroDetroitDining.venues)[number];

export type DiningClickout = {
  slug: string;
  venueName: string;
  src: string;
  dish: string | null;
  userAgent: string | null;
  referer: string | null;
  timestamp: string;
};

function sanitizeToken(value: string | null, fallback: string) {
  const trimmed = value?.trim() ?? "";
  return trimmed && TOKEN_PATTERN.test(trimmed) ? trimmed : fallback;
}

function sanitizeDish(value: string | null) {
  const trimmed = value?.trim() ?? "";
  if (!trimmed) return null;
  return trimmed.slice(0, 120);
}

export function venueBySlug(slug: string): DiningVenue | undefined {
  return metroDetroitDining.venues.find((venue) => venue.slug === slug);
}

export function destinationForVenue(venue: DiningVenue) {
  return venue.menuSourceUrl || venue.websiteUrl || venue.googleMapsUrl;
}

export function withDiningUtm(destination: string, slug: string, src: string) {
  const url = new URL(destination);
  url.searchParams.set("utm_source", "eternalorder");
  url.searchParams.set("utm_medium", src);
  url.searchParams.set("utm_campaign", "local_table");
  url.searchParams.set("utm_content", slug);
  return url.toString();
}

export function parseDiningClickout(request: Request, slugParam: string): DiningClickout | null {
  const slug = slugParam.trim();
  if (!slug || !TOKEN_PATTERN.test(slug)) return null;
  const url = new URL(request.url);
  return {
    slug,
    venueName: "",
    src: sanitizeToken(url.searchParams.get("src"), "agent_api"),
    dish: sanitizeDish(url.searchParams.get("dish")),
    userAgent: request.headers.get("user-agent"),
    referer: request.headers.get("referer"),
    timestamp: new Date().toISOString(),
  };
}

export function logDiningClickout(entry: DiningClickout) {
  console.log(
    JSON.stringify({
      event: "dining_clickout",
      slug: entry.slug,
      venueName: entry.venueName,
      src: entry.src,
      dish: entry.dish,
      userAgent: entry.userAgent,
      referer: entry.referer,
      timestamp: entry.timestamp,
    }),
  );
}

export async function sendDiningGa4Event(
  eventName: "dining_clickout" | "dining_api_fetch",
  params: Record<string, string | null | undefined>,
) {
  const measurementId = process.env.GA4_MEASUREMENT_ID;
  const apiSecret = process.env.GA4_API_SECRET;
  if (!measurementId || !apiSecret) return;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), GA4_TIMEOUT_MS);
  try {
    const endpoint = new URL("https://www.google-analytics.com/mp/collect");
    endpoint.searchParams.set("measurement_id", measurementId);
    endpoint.searchParams.set("api_secret", apiSecret);
    await fetch(endpoint, {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: "eternalorder.dining",
        events: [
          {
            name: eventName,
            params: Object.fromEntries(
              Object.entries(params).filter(([, value]) => value != null && value !== ""),
            ),
          },
        ],
      }),
    });
  } catch {
    // Best-effort analytics must never block the dining surface.
  } finally {
    clearTimeout(timer);
  }
}

export function notFoundJson() {
  return new Response(`${JSON.stringify({ error: "Venue not found" })}\n`, {
    status: 404,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export async function diningRedirectResponse(request: Request, slugParam: string) {
  const parsed = parseDiningClickout(request, slugParam);
  if (!parsed) return notFoundJson();

  const venue = venueBySlug(parsed.slug);
  if (!venue) return notFoundJson();

  const destination = destinationForVenue(venue);
  if (!destination) return notFoundJson();

  const clickout: DiningClickout = {
    ...parsed,
    venueName: venue.venueName || venue.name,
  };
  logDiningClickout(clickout);
  await sendDiningGa4Event("dining_clickout", {
    slug: clickout.slug,
    venue_name: clickout.venueName,
    src: clickout.src,
    dish: clickout.dish ? clickout.dish.slice(0, 100) : null,
  });

  return new Response(null, {
    status: 302,
    headers: {
      Location: withDiningUtm(destination, clickout.slug, clickout.src),
      "Cache-Control": "no-store",
    },
  });
}
