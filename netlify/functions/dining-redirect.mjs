import dining from "../../src/data/dining/metro-detroit.json" with { type: "json" };

const TOKEN_PATTERN = /^[A-Za-z0-9_-]+$/;
const GA4_TIMEOUT_MS = 800;

const venuesBySlug = new Map(
  (dining.venues ?? []).map((venue) => [venue.slug, venue]),
);

function jsonResponse(status, body) {
  return new Response(`${JSON.stringify(body)}\n`, {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function sanitizeToken(value, fallback) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  return trimmed && TOKEN_PATTERN.test(trimmed) ? trimmed : fallback;
}

function sanitizeDish(value) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) return null;
  return trimmed.slice(0, 120);
}

function extractSlug(req, context) {
  const url = new URL(req.url);
  const fromQuery = url.searchParams.get("slug");
  if (fromQuery) return fromQuery.trim();

  const paramSlug = context?.params?.slug;
  if (paramSlug) return String(paramSlug).trim();

  const parts = url.pathname.split("/").filter(Boolean);
  const diningIndex = parts.lastIndexOf("dining");
  if (diningIndex >= 0 && parts[diningIndex + 1]) {
    return parts[diningIndex + 1];
  }
  return parts.at(-1) ?? "";
}

function destinationForVenue(venue) {
  return venue.menuSourceUrl || venue.websiteUrl || venue.googleMapsUrl || "";
}

function withDiningUtm(destination, slug, src) {
  const url = new URL(destination);
  url.searchParams.set("utm_source", "eternalorder");
  url.searchParams.set("utm_medium", src);
  url.searchParams.set("utm_campaign", "local_table");
  url.searchParams.set("utm_content", slug);
  return url.toString();
}

async function sendGa4Clickout(params) {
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
            name: "dining_clickout",
            params,
          },
        ],
      }),
    });
  } catch {
    // Best-effort analytics must never block the redirect.
  } finally {
    clearTimeout(timer);
  }
}

async function handler(req, context) {
  const url = new URL(req.url);
  const slug = extractSlug(req, context);
  if (!slug || !TOKEN_PATTERN.test(slug)) {
    return jsonResponse(404, { error: "Venue not found" });
  }

  const venue = venuesBySlug.get(slug);
  if (!venue) {
    return jsonResponse(404, { error: "Venue not found" });
  }

  const destination = destinationForVenue(venue);
  if (!destination) {
    return jsonResponse(404, { error: "Venue not found" });
  }

  const src = sanitizeToken(url.searchParams.get("src"), "agent_api");
  const dish = sanitizeDish(url.searchParams.get("dish"));
  const venueName = venue.venueName || venue.name;
  const timestamp = new Date().toISOString();
  const userAgent = req.headers.get("user-agent");
  const referer = req.headers.get("referer");

  console.log(
    JSON.stringify({
      event: "dining_clickout",
      slug,
      venueName,
      src,
      dish,
      userAgent,
      referer,
      timestamp,
    }),
  );

  const ga4Params = {
    slug,
    venue_name: venueName,
    src,
  };
  if (dish) ga4Params.dish = dish.slice(0, 100);

  await sendGa4Clickout(ga4Params);

  return new Response(null, {
    status: 302,
    headers: {
      Location: withDiningUtm(destination, slug, src),
      "Cache-Control": "no-store",
    },
  });
}

export default handler;

export const config = {
  path: "/go/dining/:slug",
};
