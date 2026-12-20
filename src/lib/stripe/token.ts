import { createHmac, timingSafeEqual } from "node:crypto";

const TTL_SECONDS = 7 * 24 * 60 * 60;

type TokenPayload = {
  sid: string;
  exp: number;
};

function sign(payload: string, secret: string): Buffer {
  return createHmac("sha256", secret).update(payload).digest();
}

export function mintDownloadToken(
  sessionId: string,
  secret: string,
  now = Date.now(),
): string {
  const payload: TokenPayload = {
    sid: sessionId,
    exp: Math.floor(now / 1000) + TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = sign(encoded, secret).toString("base64url");
  return `${encoded}.${signature}`;
}

export function readDownloadToken(
  token: string,
  secret: string,
  now = Date.now(),
): { ok: true; sessionId: string } | { ok: false; reason: "invalid" | "expired" } {
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return { ok: false, reason: "invalid" };

  let given: Buffer;
  try {
    given = Buffer.from(signature, "base64url");
  } catch {
    return { ok: false, reason: "invalid" };
  }

  const expected = sign(encoded, secret);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return { ok: false, reason: "invalid" };
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as TokenPayload;
    if (!payload.sid || typeof payload.exp !== "number") {
      return { ok: false, reason: "invalid" };
    }
    if (payload.exp * 1000 <= now) return { ok: false, reason: "expired" };
    return { ok: true, sessionId: payload.sid };
  } catch {
    return { ok: false, reason: "invalid" };
  }
}
