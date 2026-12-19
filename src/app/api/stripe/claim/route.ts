import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe/client";
import { serverEnv } from "@/lib/stripe/env";
import { downloadPath, fulfillmentType } from "@/lib/stripe/fulfill";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get("session_id")?.trim() ?? "";
  if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId)) {
    return NextResponse.json({ ok: false, error: "Missing checkout session." }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ ok: false, error: "Checkout is not configured." }, { status: 503 });
  }

  let session;
  try {
    session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["line_items.data.price.product"],
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Checkout session was not found." }, { status: 404 });
  }

  if (session.payment_status !== "paid") {
    return NextResponse.json({ ok: false, error: "Payment is not complete." }, { status: 402 });
  }

  const type = await fulfillmentType(stripe, session);
  if (type !== "digital_codex") {
    return NextResponse.json(
      { ok: false, error: "This checkout is not a digital Codex." },
      { status: 409 },
    );
  }

  if (!serverEnv("DOWNLOAD_SIGNING_SECRET")) {
    return NextResponse.json({ ok: false, error: "Download signing is not configured." }, { status: 503 });
  }

  const downloadUrl = downloadPath(session.id);
  if (!downloadUrl) {
    return NextResponse.json({ ok: false, error: "Download signing is not configured." }, { status: 503 });
  }

  return NextResponse.json({
    ok: true,
    customerEmail: session.customer_details?.email ?? session.customer_email ?? "",
    downloadUrl,
  });
}
