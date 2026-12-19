import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe/client";
import { serverEnv } from "@/lib/stripe/env";
import {
  absoluteDownloadUrl,
  dispatchGelatoOrder,
  downloadPath,
  fulfillmentType,
  productMetadata,
  sendCodexReceipt,
} from "@/lib/stripe/fulfill";
import { alreadyProcessed, markProcessed } from "@/lib/stripe/idempotency";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const stripe = getStripe();
  const webhookSecret = serverEnv("STRIPE_WEBHOOK_SECRET");
  if (!stripe || !webhookSecret) {
    return NextResponse.json({ ok: false, error: "Webhook is not configured." }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ ok: false, error: "Missing Stripe signature." }, { status: 400 });
  }

  const rawBody = await request.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid Stripe signature." }, { status: 400 });
  }

  if (await alreadyProcessed(event.id)) {
    return NextResponse.json({ ok: true, duplicate: true });
  }

  if (event.type !== "checkout.session.completed") {
    await markProcessed(event.id);
    return NextResponse.json({ ok: true, ignored: true });
  }

  const sessionRef = event.data.object as Stripe.Checkout.Session;
  const session = await stripe.checkout.sessions.retrieve(sessionRef.id, {
    expand: ["line_items.data.price.product"],
  });

  if (session.payment_status !== "paid") {
    await markProcessed(event.id);
    return NextResponse.json({ ok: true, unpaid: true });
  }

  if (await alreadyProcessed(session.id)) {
    await markProcessed(event.id);
    return NextResponse.json({ ok: true, duplicate: true });
  }

  try {
    const type = await fulfillmentType(stripe, session);
    if (type === "digital_codex") {
      const path = downloadPath(session.id);
      if (!path) {
        return NextResponse.json(
          { ok: false, error: "Download signing is not configured." },
          { status: 503 },
        );
      }
      const email = session.customer_details?.email || session.customer_email || "";
      if (email) await sendCodexReceipt(email, absoluteDownloadUrl(path));
      else console.info("Paid Codex session has no customer email; receipt skipped.");
    } else if (type === "gelato_pod") {
      const metadata = await productMetadata(stripe, session);
      await dispatchGelatoOrder(session, metadata);
    } else {
      console.info(`Checkout ${session.id} has no fulfillment_type; nothing to fulfill.`);
    }
  } catch (error) {
    console.error("Stripe fulfillment failed.", error);
    return NextResponse.json({ ok: false, error: "Fulfillment failed." }, { status: 500 });
  }

  await markProcessed(event.id);
  await markProcessed(session.id);
  return NextResponse.json({ ok: true });
}
