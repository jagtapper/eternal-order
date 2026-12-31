import type { Metadata } from "next";
import { ProtocolCatalog } from "@/components/protocol/ProtocolCatalog";
import { ProtocolDisclosures, ProtocolOfferings } from "@/components/protocol/ProtocolOfferings";
import { ProtocolHero } from "@/components/protocol/ProtocolHero";
import { ProtocolSelectionProvider } from "@/components/protocol/ProtocolSelection";
import { ProtocolSelector } from "@/components/protocol/ProtocolSelector";
import { ProtocolTiers } from "@/components/protocol/ProtocolTiers";
import { JsonLd } from "@/components/seo/JsonLd";
import { ogImageSize } from "@/lib/ogCard";
import {
  PROTOCOL_JSON_URL,
  PROTOCOL_PAGE_DESCRIPTION,
  protocolPageJsonLd,
} from "@/lib/protocolJson";

const protocolOgImage = {
  url: "/opengraph-image",
  width: ogImageSize.width,
  height: ogImageSize.height,
};

export const metadata: Metadata = {
  title: "Sharira-Sadhana",
  description: PROTOCOL_PAGE_DESCRIPTION,
  openGraph: {
    title: "Sharira-Sadhana",
    description: PROTOCOL_PAGE_DESCRIPTION,
    images: [protocolOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharira-Sadhana",
    description: PROTOCOL_PAGE_DESCRIPTION,
    images: [protocolOgImage],
  },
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
