import { jsonResponse } from "@/lib/machine";
import { protocolJsonDocument } from "@/lib/protocolJson";

export const dynamic = "force-static";

export function GET() {
  return jsonResponse(protocolJsonDocument());
}
