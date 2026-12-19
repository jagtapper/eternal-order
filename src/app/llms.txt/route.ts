import { llmsTxtDocument, textResponse } from "@/lib/machine";

export const dynamic = "force-static";

export function GET() {
  return textResponse(llmsTxtDocument());
}
