import { notFound } from "next/navigation";

// Protocol stays unpublished until affiliate approvals land.
// The v1 page components, protocol data, and Stripe/Gelato routes remain in
// the repo so /protocol (including PR #6 v2) can be restored later.
export default function ProtocolPage() {
  notFound();
}
