import { notFound } from "next/navigation";

// Protocol stays unpublished until affiliate approvals land.
// The v2 page components, protocol data, card thumbnails, and Stripe/Gelato
// routes remain in the repo so /protocol can be restored later.
export default function ProtocolPage() {
  notFound();
}
