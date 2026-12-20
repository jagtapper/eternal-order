import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import type Stripe from "stripe";
import { codexDownloadTarget, presignBucketObject } from "./downloadTarget";
import { dispatchGelatoOrder, resolvePrintAssetUrl } from "./fulfill";

const ENV_KEYS = [
  "CODEX_S3_BUCKET",
  "CODEX_S3_KEY",
  "CODEX_S3_REGION",
  "CODEX_S3_ENDPOINT",
  "CODEX_S3_ACCESS_KEY_ID",
  "CODEX_S3_SECRET_ACCESS_KEY",
  "AWS_ACCESS_KEY_ID",
  "AWS_SECRET_ACCESS_KEY",
  "AWS_REGION",
  "CODEX_DOWNLOAD_URL",
  "GELATO_API_KEY",
] as const;

const saved = new Map<string, string | undefined>();

function setR2Env() {
  process.env.CODEX_S3_BUCKET = "eternal-order-private";
  process.env.CODEX_S3_REGION = "auto";
  process.env.CODEX_S3_ENDPOINT = "https://example.r2.cloudflarestorage.com";
  process.env.CODEX_S3_ACCESS_KEY_ID = "test-access";
  process.env.CODEX_S3_SECRET_ACCESS_KEY = "test-secret";
}

function clearEnv() {
  for (const key of ENV_KEYS) delete process.env[key];
}

function paidPlateSession(): Stripe.Checkout.Session {
  return {
    id: "cs_test_plate",
    currency: "usd",
    customer_details: { email: "buyer@example.com", phone: "" },
    collected_information: {
      shipping_details: {
        name: "Ada Lovelace",
        address: {
          line1: "1 Temple Way",
          line2: "",
          city: "Austin",
          state: "TX",
          postal_code: "78701",
          country: "US",
        },
      },
    },
  } as Stripe.Checkout.Session;
}

describe("print asset resolution", () => {
  beforeEach(() => {
    for (const key of ENV_KEYS) saved.set(key, process.env[key]);
    clearEnv();
  });

  afterEach(() => {
    for (const key of ENV_KEYS) {
      const value = saved.get(key);
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  it("presigns a private print key for 24 hours", () => {
    setR2Env();
    const url = presignBucketObject("pod-prints/sri-yantra-16x20.png", 86400);
    assert.ok(url);
    const parsed = new URL(url);
    assert.equal(parsed.host, "example.r2.cloudflarestorage.com");
    assert.equal(
      parsed.pathname,
      "/eternal-order-private/pod-prints/sri-yantra-16x20.png",
    );
    assert.equal(parsed.searchParams.get("X-Amz-Expires"), "86400");
    assert.ok(parsed.searchParams.get("X-Amz-Signature"));
  });

  it("keeps Codex downloads on a 300-second presign", () => {
    setR2Env();
    const url = codexDownloadTarget();
    assert.ok(url);
    const parsed = new URL(url);
    assert.equal(parsed.searchParams.get("X-Amz-Expires"), "300");
    assert.match(parsed.pathname, /satya-longevity-codex-v1\.zip$/);
  });

  it("prefers print_asset_key over print_asset_url", () => {
    setR2Env();
    const url = resolvePrintAssetUrl({
      print_asset_key: "pod-prints/maha-yuga-wheel-16x20.png",
      print_asset_url: "https://cdn.example.com/public-wheel.png",
    });
    const parsed = new URL(url);
    assert.equal(parsed.searchParams.get("X-Amz-Expires"), "86400");
    assert.match(parsed.pathname, /pod-prints\/maha-yuga-wheel-16x20\.png$/);
    assert.equal(url.includes("cdn.example.com"), false);
  });

  it("falls back to print_asset_url when the key cannot be presigned", () => {
    const url = resolvePrintAssetUrl({
      print_asset_key: "pod-prints/sri-yantra-16x20.png",
      print_asset_url: "https://cdn.example.com/sri-yantra.png",
    });
    assert.equal(url, "https://cdn.example.com/sri-yantra.png");
  });

  it("falls back to print_asset_url when no key is set", () => {
    const url = resolvePrintAssetUrl({
      print_asset_url: "https://cdn.example.com/sri-yantra.png",
    });
    assert.equal(url, "https://cdn.example.com/sri-yantra.png");
  });

  it("throws when neither print asset can be resolved", () => {
    assert.throws(
      () => resolvePrintAssetUrl({ print_asset_key: "pod-prints/sri-yantra-16x20.png" }),
      /could not be presigned/,
    );
    assert.throws(() => resolvePrintAssetUrl({}), /missing print_asset_key and print_asset_url/);
  });

  it("sends Gelato the presigned print URL", async () => {
    setR2Env();
    process.env.GELATO_API_KEY = "gelato-test";
    const calls: { url: string; body: string }[] = [];
    const originalFetch = globalThis.fetch;
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      calls.push({ url: String(input), body: String(init?.body ?? "") });
      return new Response("{}", { status: 200 });
    }) as typeof fetch;

    try {
      await dispatchGelatoOrder(paidPlateSession(), {
        gelato_product_uid: "poster_product",
        print_asset_key: "pod-prints/sri-yantra-16x20.png",
        print_asset_url: "https://cdn.example.com/public.png",
      });
    } finally {
      globalThis.fetch = originalFetch;
    }

    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, "https://order.gelatoapis.com/v4/orders");
    const payload = JSON.parse(calls[0].body) as {
      items: { files: { url: string }[] }[];
    };
    const fileUrl = payload.items[0].files[0].url;
    assert.equal(new URL(fileUrl).searchParams.get("X-Amz-Expires"), "86400");
    assert.match(fileUrl, /pod-prints\/sri-yantra-16x20\.png/);
  });
});
