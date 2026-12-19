import { NextResponse } from "next/server";
import { codexDownloadTarget } from "@/lib/stripe/downloadTarget";
import { serverEnv } from "@/lib/stripe/env";
import { readDownloadToken } from "@/lib/stripe/token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token")?.trim() ?? "";
  const secret = serverEnv("DOWNLOAD_SIGNING_SECRET");
  if (!secret) {
    return NextResponse.json({ ok: false, error: "Download signing is not configured." }, { status: 503 });
  }
  if (!token) {
    return NextResponse.json({ ok: false, error: "Missing download token." }, { status: 401 });
  }

  const parsed = readDownloadToken(token, secret);
  if (!parsed.ok && parsed.reason === "expired") {
    return NextResponse.json({ ok: false, error: "This download link has expired." }, { status: 410 });
  }
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, error: "This download link is not valid." }, { status: 401 });
  }

  const target = codexDownloadTarget();
  if (!target) {
    return NextResponse.json(
      { ok: false, error: "The Codex file is not configured." },
      { status: 503 },
    );
  }

  return NextResponse.redirect(target, 302);
}
