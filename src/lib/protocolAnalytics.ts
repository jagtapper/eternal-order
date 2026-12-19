type ProtocolEventParams = Record<string, string | number>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Fire a GA4 event when gtag is present. No-op if analytics is absent or blocked. */
export function trackProtocolEvent(
  name: string,
  params: ProtocolEventParams = {},
) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", name, params);
  } catch {
    // Analytics must never break a checkout or partner click.
  }
}
