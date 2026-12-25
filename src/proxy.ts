import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Protocol stays unpublished until affiliate approvals land.
// Root loading.tsx streams a 200 if the page calls notFound(), so rewrite
// /protocol and its subpaths to an unmatched route and return a real HTTP 404.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = "/__protocol-unpublished";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/protocol", "/protocol/:path*"],
};
