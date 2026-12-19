/**
 * Webhook idempotency.
 *
 * On Netlify, processed Stripe event ids are stored in Netlify Blobs.
 * If Blobs is unavailable (local `next dev`, or a runtime without the store),
 * the process falls back to an in-memory Set. That fallback is per instance
 * only: a cold start or a second function instance can see the same event
 * again. Gelato orders also use `orderReferenceId = session.id`, and Resend
 * sends are skipped only after a successful mark, so a retry can resend mail
 * if the process dies between the send and the mark.
 */

const memory = new Set<string>();

async function blobStore() {
  try {
    const { getStore } = await import("@netlify/blobs");
    return getStore("stripe-webhook-events");
  } catch {
    return null;
  }
}

export async function alreadyProcessed(eventId: string): Promise<boolean> {
  const store = await blobStore();
  if (store) {
    try {
      const value = await store.get(eventId);
      if (value) return true;
    } catch (error) {
      console.warn("Netlify Blobs read failed; using in-memory idempotency.", error);
    }
  }
  return memory.has(eventId);
}

export async function markProcessed(eventId: string): Promise<void> {
  memory.add(eventId);
  const store = await blobStore();
  if (!store) return;
  try {
    await store.set(eventId, new Date().toISOString());
  } catch (error) {
    console.warn("Netlify Blobs write failed; event marked in memory only.", error);
  }
}
