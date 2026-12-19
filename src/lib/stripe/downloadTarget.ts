import { createHash, createHmac } from "node:crypto";
import { serverEnv } from "@/lib/stripe/env";

function hmac(key: Buffer | string, value: string): Buffer {
  return createHmac("sha256", key).update(value).digest();
}

function sha256Hex(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function encodeRfc3986(value: string): string {
  return encodeURIComponent(value).replace(/[!'()*]/g, (char) =>
    `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

/** Short-lived S3/R2 GET URL. Returns null when bucket credentials are incomplete. */
export function presignCodexObject(expiresSeconds = 300): string | null {
  const bucket = serverEnv("CODEX_S3_BUCKET");
  const accessKey = serverEnv("AWS_ACCESS_KEY_ID") || serverEnv("CODEX_S3_ACCESS_KEY_ID");
  const secretKey =
    serverEnv("AWS_SECRET_ACCESS_KEY") || serverEnv("CODEX_S3_SECRET_ACCESS_KEY");
  if (!bucket || !accessKey || !secretKey) return null;

  const region = serverEnv("CODEX_S3_REGION") || serverEnv("AWS_REGION") || "auto";
  const key = serverEnv("CODEX_S3_KEY") || "satya-longevity-codex-v1.zip";
  const endpoint = serverEnv("CODEX_S3_ENDPOINT").replace(/\/$/, "");
  const host = endpoint
    ? new URL(endpoint).host
    : `${bucket}.s3.${region}.amazonaws.com`;
  const base = endpoint
    ? `${endpoint}/${bucket}/${key.split("/").map(encodeRfc3986).join("/")}`
    : `https://${host}/${key.split("/").map(encodeRfc3986).join("/")}`;

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const credential = `${accessKey}/${dateStamp}/${region}/s3/aws4_request`;
  const query = new URLSearchParams({
    "X-Amz-Algorithm": "AWS4-HMAC-SHA256",
    "X-Amz-Credential": credential,
    "X-Amz-Date": amzDate,
    "X-Amz-Expires": String(expiresSeconds),
    "X-Amz-SignedHeaders": "host",
  });
  const canonicalQuery = [...query.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, value]) => `${encodeRfc3986(name)}=${encodeRfc3986(value)}`)
    .join("&");
  const canonicalPath = endpoint
    ? `/${bucket}/${key.split("/").map(encodeRfc3986).join("/")}`
    : `/${key.split("/").map(encodeRfc3986).join("/")}`;
  const canonicalRequest = [
    "GET",
    canonicalPath,
    canonicalQuery,
    `host:${host}`,
    "",
    "host",
    "UNSIGNED-PAYLOAD",
  ].join("\n");
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    `${dateStamp}/${region}/s3/aws4_request`,
    sha256Hex(canonicalRequest),
  ].join("\n");
  const signingKey = hmac(
    hmac(hmac(hmac(`AWS4${secretKey}`, dateStamp), region), "s3"),
    "aws4_request",
  );
  const signature = createHmac("sha256", signingKey).update(stringToSign).digest("hex");
  return `${base}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}

export function codexDownloadTarget(): string | null {
  return presignCodexObject() || serverEnv("CODEX_DOWNLOAD_URL") || null;
}
