import { env } from "node:process";

/** Read a server secret at runtime so the bundler does not inline it. */
export function serverEnv(name: string): string {
  return env[name]?.trim() ?? "";
}

export function publicSiteUrl(): string {
  const configured =
    serverEnv("PUBLIC_SITE_URL") ||
    serverEnv("NEXT_PUBLIC_SITE_URL") ||
    "https://eternalorder.org";
  return configured.replace(/\/$/, "");
}
