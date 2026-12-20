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
    "Prolong your longevity as we enter the Satya Yuga. Sharira-Sadhana is a structured daily longevity system: a daily rhythm blueprint and classical Rasayana support.",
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
