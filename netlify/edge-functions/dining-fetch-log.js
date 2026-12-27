const GA4_TIMEOUT_MS = 800;
const TOKEN_PATTERN = /^[A-Za-z0-9_-]+$/;

function readEnv(name) {
  try {
    if (typeof Netlify !== "undefined" && Netlify.env?.get) {
      const value = Netlify.env.get(name);
      if (value) return value;
    }
  } catch {
    // Fall through to other env sources.
  }
  try {
    if (typeof Deno !== "undefined" && Deno.env?.get) {
      return Deno.env.get(name) ?? "";
    }
  } catch {
    // Ignore missing Deno env access.
  }
  return "";
}

function sanitizeOptionalToken(value) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) return null;
  return TOKEN_PATTERN.test(trimmed) ? trimmed : trimmed.slice(0, 80);
}

async function sendGa4Fetch(params) {
  const measurementId = readEnv("GA4_MEASUREMENT_ID");
  const apiSecret = readEnv("GA4_API_SECRET");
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
            name: "dining_api_fetch",
            params,
          },
        ],
      }),
    });
  } catch {
    // Best-effort analytics must never break the JSON response.
  } finally {
    clearTimeout(timer);
  }
}

async function handler(request, context) {
  const url = new URL(request.url);
  const requestedCity = sanitizeOptionalToken(url.searchParams.get("city"));
  const src = sanitizeOptionalToken(url.searchParams.get("src"));
  const userAgent = request.headers.get("user-agent");
  const timestamp = new Date().toISOString();

  console.log(
    JSON.stringify({
      event: "dining_api_fetch",
      path: url.pathname,
      requestedCity,
      src,
      userAgent,
      timestamp,
    }),
  );

  const ga4Params = {
    path: url.pathname.slice(0, 100),
  };
  if (requestedCity) ga4Params.requested_city = requestedCity.slice(0, 100);
  if (src) ga4Params.src = src.slice(0, 100);

  const analytics = sendGa4Fetch(ga4Params);
  if (typeof context.waitUntil === "function") {
    context.waitUntil(analytics);
  } else {
    await analytics;
  }

  const response = await context.next();
  const headers = new Headers(response.headers);
  if (url.pathname.endsWith(".json")) {
    headers.set("Content-Type", "application/json; charset=utf-8");
    headers.set("Access-Control-Allow-Origin", "*");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default handler;

export const config = {
  path: "/api/dining/*",
};
