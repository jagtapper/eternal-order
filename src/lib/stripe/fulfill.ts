import type Stripe from "stripe";
import { presignBucketObject } from "@/lib/stripe/downloadTarget";
import { publicSiteUrl, serverEnv } from "@/lib/stripe/env";
import { mintDownloadToken } from "@/lib/stripe/token";

const GELATO_PRINT_URL_TTL_SECONDS = 24 * 60 * 60;

/**
 * Prefer a private R2 object key, then a public print URL.
 * Gelato fetches the file asynchronously, so the presigned URL lasts 24 hours.
 */
export function resolvePrintAssetUrl(metadata: Stripe.Metadata): string {
  const key = metadata.print_asset_key?.trim() ?? "";
  if (key) {
    const signed = presignBucketObject(key, GELATO_PRINT_URL_TTL_SECONDS);
    if (signed) return signed;
  }

  const url = metadata.print_asset_url?.trim() ?? "";
  if (url) return url;

  if (key) {
    throw new Error(
      "Gelato print_asset_key could not be presigned. Set CODEX_S3_BUCKET and R2 credentials, or provide print_asset_url.",
    );
  }
  throw new Error("Gelato order is missing print_asset_key and print_asset_url.");
}

function splitName(name: string): { firstName: string; lastName: string } {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: "Customer", lastName: "-" };
  if (parts.length === 1) return { firstName: parts[0], lastName: "-" };
  return { firstName: parts[0], lastName: parts.slice(1).join(" ") };
}

export async function fulfillmentType(
  stripe: Stripe,
  session: Stripe.Checkout.Session,
): Promise<string> {
  const fromSession = session.metadata?.fulfillment_type?.trim() ?? "";
  if (fromSession) return fromSession;

  const items = session.line_items?.data ?? [];
  for (const item of items) {
    const product = item.price?.product;
    if (!product || typeof product === "string") {
      if (typeof product === "string") {
        const retrieved = await stripe.products.retrieve(product);
        const type = retrieved.metadata?.fulfillment_type?.trim() ?? "";
        if (type) return type;
      }
      continue;
    }
    if ("deleted" in product && product.deleted) continue;
    const type = product.metadata?.fulfillment_type?.trim() ?? "";
    if (type) return type;
  }
  return "";
}

export async function productMetadata(
  stripe: Stripe,
  session: Stripe.Checkout.Session,
): Promise<Stripe.Metadata> {
  const merged: Stripe.Metadata = { ...(session.metadata ?? {}) };
  for (const item of session.line_items?.data ?? []) {
    const product = item.price?.product;
    if (!product) continue;
    const retrieved =
      typeof product === "string" ? await stripe.products.retrieve(product) : product;
    if ("deleted" in retrieved && retrieved.deleted) continue;
    Object.assign(merged, retrieved.metadata ?? {});
  }
  return merged;
}

export function downloadPath(sessionId: string): string | null {
  const secret = serverEnv("DOWNLOAD_SIGNING_SECRET");
  if (!secret) return null;
  const token = mintDownloadToken(sessionId, secret);
  return `/api/stripe/download?token=${encodeURIComponent(token)}`;
}

export async function sendCodexReceipt(email: string, downloadUrl: string): Promise<void> {
  const apiKey = serverEnv("RESEND_API_KEY");
  if (!apiKey) {
    console.info("RESEND_API_KEY unset; skipping Codex receipt email.");
    return;
  }
  const from = serverEnv("RESEND_FROM_EMAIL") || "Eternal Order <codex@eternalorder.org>";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: "Your Satya Longevity Codex",
      text: [
        "Thank you. Your Satya Longevity Codex is ready.",
        "",
        `Download, valid for 7 days: ${downloadUrl}`,
        "",
        "Eternal Order",
      ].join("\n"),
    }),
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend rejected the receipt (${response.status}): ${detail}`);
  }
}

export async function dispatchGelatoOrder(
  session: Stripe.Checkout.Session,
  metadata: Stripe.Metadata,
): Promise<void> {
  const apiKey = serverEnv("GELATO_API_KEY");
  if (!apiKey) {
    console.info("GELATO_API_KEY unset; skipping Gelato order.");
    return;
  }

  const shipping = session.collected_information?.shipping_details;
  const address = shipping?.address;
  const country = address?.country?.trim().toUpperCase() ?? "";
  if (!shipping || !address || !/^[A-Z]{2}$/.test(country)) {
    throw new Error("Gelato order is missing a shipping address with a 2-letter country.");
  }

  const productUid = metadata.gelato_product_uid?.trim() ?? "";
  if (!productUid) {
    throw new Error("Gelato order is missing gelato_product_uid.");
  }
  const printAsset = resolvePrintAssetUrl(metadata);

  const { firstName, lastName } = splitName(shipping.name || "");
  const response = await fetch("https://order.gelatoapis.com/v4/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-KEY": apiKey,
    },
    body: JSON.stringify({
      orderType: "order",
      orderReferenceId: session.id,
      customerReferenceId: session.customer_details?.email || session.id,
      currency: (session.currency || "usd").toUpperCase(),
      items: [
        {
          itemReferenceId: `${session.id}-1`,
          productUid,
          files: [{ type: "default", url: printAsset }],
          quantity: 1,
        },
      ],
      shippingAddress: {
        firstName,
        lastName,
        addressLine1: address.line1 || "",
        addressLine2: address.line2 || "",
        city: address.city || "",
        postCode: address.postal_code || "",
        state: address.state || "",
        country,
        email: session.customer_details?.email || "",
        phone: session.customer_details?.phone || "",
      },
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Gelato rejected the order (${response.status}): ${detail}`);
  }
}

export function absoluteDownloadUrl(path: string): string {
  return `${publicSiteUrl()}${path}`;
}
