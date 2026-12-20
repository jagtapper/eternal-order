import type { Metadata } from "next";
import { ProtocolCatalog } from "@/components/protocol/ProtocolCatalog";
import { ProtocolDisclosures, ProtocolOfferings } from "@/components/protocol/ProtocolOfferings";
import { ProtocolHero } from "@/components/protocol/ProtocolHero";
import { ProtocolSelectionProvider } from "@/components/protocol/ProtocolSelection";
import { ProtocolSelector } from "@/components/protocol/ProtocolSelector";
import { ProtocolTiers } from "@/components/protocol/ProtocolTiers";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  PROTOCOL_JSON_URL,
  protocolPageJsonLd,
} from "@/lib/protocolJson";

export const metadata: Metadata = {
  title: "Sharira-Sadhana",
  description:
    "Prolong your longevity as we enter the Satya Yuga. Sharira-Sadhana offers personalized classical inputs for daily resilience, clarity, and rhythm, with direct links to verified partner products.",
  alternates: {
    types: {
      "application/json": PROTOCOL_JSON_URL,
    },
  },
};

export default function ProtocolPage() {
  return (
    <>
      <JsonLd data={protocolPageJsonLd()} />
      <ProtocolHero />
      <ProtocolTiers />
      <ProtocolSelectionProvider>
        <ProtocolSelector />
        <ProtocolOfferings />
      </ProtocolSelectionProvider>
      <ProtocolCatalog />
      <ProtocolDisclosures />
    </>
  );
}
