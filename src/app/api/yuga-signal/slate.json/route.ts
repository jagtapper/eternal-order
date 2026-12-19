import { jsonResponse, yugaSignalSlateDocument } from "@/lib/machine";

export const dynamic = "force-static";

export function GET() {
  return jsonResponse(yugaSignalSlateDocument());
}
