import { jsonResponse, x402DiscoveryManifest } from "@/lib/machine";

export const dynamic = "force-static";

export function GET() {
  return jsonResponse(x402DiscoveryManifest());
}
