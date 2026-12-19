import { jsonResponse, spotlightSlateDocument } from "@/lib/machine";

export const dynamic = "force-static";

export function GET() {
  return jsonResponse(spotlightSlateDocument());
}
