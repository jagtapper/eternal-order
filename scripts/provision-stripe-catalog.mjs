#!/usr/bin/env node
/**
 * Idempotent Stripe catalog + Payment Link provisioner.
 * Re-running reuses products whose metadata.eo_sku already exists.
 * Writes the three Payment Link URLs into .env.local. Does not print secrets.
 *
 * Required: STRIPE_SECRET_KEY, PUBLIC_SITE_URL
 * Required for the metal SKUs: GELATO_SRI_YANTRA_UID, GELATO_YUGA_WHEEL_UID,
 * and either a private R2 key (SRI_YANTRA_PRINT_KEY, YUGA_WHEEL_PRINT_KEY)
 * or a public URL (SRI_YANTRA_PRINT_URL, YUGA_WHEEL_PRINT_URL).
 * Prefer the keys so full-resolution print PNGs stay private.
 */
import { readFileSync, writeFileSync } from "node:fs";
import Stripe from "stripe";

const secret = process.env.STRIPE_SECRET_KEY?.trim();
const siteUrl = (process.env.PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "")
  .trim()
  .replace(/\/$/, "");

if (!secret || !siteUrl) {
  console.error("Set STRIPE_SECRET_KEY and PUBLIC_SITE_URL before provisioning.");
  process.exit(1);
}

const metal = [
  {
    sku: "eo_sri_yantra_metal_16x20",
    name: "Sri Yantra — 16×20 brushed aluminum",
    envName: "NEXT_PUBLIC_POD_SRIYANTRA_URL",
    gelatoUid: process.env.GELATO_SRI_YANTRA_UID?.trim() || "",
    printKey: process.env.SRI_YANTRA_PRINT_KEY?.trim() || "",
    printUrl: process.env.SRI_YANTRA_PRINT_URL?.trim() || "",
  },
  {
    sku: "eo_yuga_wheel_metal_16x20",
    name: "Maha-Yuga Wheel — 16×20 brushed aluminum",
    envName: "NEXT_PUBLIC_POD_YUGAWHEEL_URL",
    gelatoUid: process.env.GELATO_YUGA_WHEEL_UID?.trim() || "",
    printKey: process.env.YUGA_WHEEL_PRINT_KEY?.trim() || "",
    printUrl: process.env.YUGA_WHEEL_PRINT_URL?.trim() || "",
  },
];

for (const item of metal) {
  if (!item.gelatoUid || (!item.printKey && !item.printUrl)) {
    console.error(
      "Set GELATO_SRI_YANTRA_UID and GELATO_YUGA_WHEEL_UID, plus SRI_YANTRA_PRINT_KEY / YUGA_WHEEL_PRINT_KEY or the matching PRINT_URL fallbacks.",
    );
    process.exit(1);
  }
}

function printMetadata(item) {
  return {
    ...(item.printKey ? { print_asset_key: item.printKey } : {}),
    ...(item.printUrl ? { print_asset_url: item.printUrl } : {}),
  };
}

const stripe = new Stripe(secret);

async function findProduct(sku) {
  try {
    const found = await stripe.products.search({
      query: `metadata['eo_sku']:'${sku}'`,
      limit: 1,
    });
    if (found.data[0]) return found.data[0];
  } catch (error) {
    console.warn(`Product search unavailable (${error.message}). Listing active products.`);
  }
  for await (const product of stripe.products.list({ active: true, limit: 100 })) {
    if (product.metadata?.eo_sku === sku) return product;
  }
  return null;
}

async function findPaymentLink(sku) {
  for await (const link of stripe.paymentLinks.list({ active: true, limit: 100 })) {
    if (link.metadata?.eo_sku === sku) return link;
  }
  return null;
}

async function upsertProduct({ sku, name, description, metadata, taxCode }) {
  const existing = await findProduct(sku);
  const payload = {
    name,
    description,
    metadata,
    ...(taxCode ? { tax_code: taxCode } : {}),
  };
  if (existing) {
    return stripe.products.update(existing.id, payload);
  }
  try {
    return await stripe.products.create(payload);
  } catch (error) {
    if (!taxCode) throw error;
    console.warn(`Tax code ${taxCode} was rejected. Creating ${sku} with the account default.`);
    const withoutTax = { ...payload };
    delete withoutTax.tax_code;
    return stripe.products.create(withoutTax);
  }
}

async function upsertPrice(productId, unitAmount) {
  for await (const price of stripe.prices.list({ product: productId, active: true, limit: 100 })) {
    if (price.unit_amount === unitAmount && price.currency === "usd") return price;
  }
  return stripe.prices.create({
    product: productId,
    unit_amount: unitAmount,
    currency: "usd",
    tax_behavior: "exclusive",
  });
}

async function upsertPaymentLink(sku, params) {
  const existing = await findPaymentLink(sku);
  if (existing) {
    console.log(`Reusing Payment Link for ${sku}: ${existing.url}`);
    return existing;
  }
  try {
    return await stripe.paymentLinks.create({
      ...params,
      automatic_tax: { enabled: true },
    });
  } catch (error) {
    console.warn(
      `Stripe Tax is not available for ${sku} (${error.message}). Creating the Payment Link without automatic tax.`,
    );
    return stripe.paymentLinks.create(params);
  }
}

function writeEnvLocal(entries) {
  let current = "";
  try {
    current = readFileSync(".env.local", "utf8");
  } catch {
    current = "";
  }
  const lines = current ? current.split(/\r?\n/) : [];
  for (const [name, value] of Object.entries(entries)) {
    const index = lines.findIndex((line) => line.startsWith(`${name}=`));
    const next = `${name}=${value}`;
    if (index >= 0) lines[index] = next;
    else lines.push(next);
  }
  const body = `${lines.filter((line, index) => line || index < lines.length - 1).join("\n")}\n`;
  writeFileSync(".env.local", body, { mode: 0o600 });
}

const codex = await upsertProduct({
  sku: "eo_satya_codex_v1",
  name: "Satya Longevity & Circadian Codex",
  description: "PDF protocol and three lossless practice tracks.",
  taxCode: "txcd_10302000",
  metadata: {
    eo_sku: "eo_satya_codex_v1",
    fulfillment_type: "digital_codex",
  },
});
const codexPrice = await upsertPrice(codex.id, 2700);
const codexLink = await upsertPaymentLink("eo_satya_codex_v1", {
  line_items: [{ price: codexPrice.id, quantity: 1 }],
  metadata: {
    fulfillment_type: "digital_codex",
    eo_sku: "eo_satya_codex_v1",
  },
  after_completion: {
    type: "redirect",
    redirect: {
      url: `${siteUrl}/protocol?claim_session={CHECKOUT_SESSION_ID}`,
    },
  },
});

const minted = {
  NEXT_PUBLIC_STRIPE_CODEX_URL: codexLink.url,
};

for (const item of metal) {
  const product = await upsertProduct({
    sku: item.sku,
    name: item.name,
    description: "Archival brushed-aluminum plate. Fulfilled in 5–7 business days.",
    metadata: {
      eo_sku: item.sku,
      fulfillment_type: "gelato_pod",
      gelato_product_uid: item.gelatoUid,
      ...printMetadata(item),
    },
  });
  const price = await upsertPrice(product.id, 9800);
  const link = await upsertPaymentLink(item.sku, {
    line_items: [{ price: price.id, quantity: 1 }],
    metadata: {
      fulfillment_type: "gelato_pod",
      eo_sku: item.sku,
      gelato_product_uid: item.gelatoUid,
      ...printMetadata(item),
    },
    shipping_address_collection: { allowed_countries: ["US", "CA"] },
    after_completion: {
      type: "hosted_confirmation",
      hosted_confirmation: {
        custom_message:
          "Thank you. Your archival brushed-aluminum plate is fulfilled in 5–7 business days.",
      },
    },
  });
  minted[item.envName] = link.url;
}

writeEnvLocal(minted);
console.log("Wrote Payment Link URLs to .env.local:");
for (const [name, url] of Object.entries(minted)) {
  console.log(`  ${name}=${url}`);
}
