import type { Metadata } from "next";
import { ProtocolDisclosures, ProtocolOfferings } from "@/components/protocol/ProtocolOfferings";
import { ProtocolHero } from "@/components/protocol/ProtocolHero";
import { ProtocolSelector } from "@/components/protocol/ProtocolSelector";
import { partners } from "@/config/commerceLinks";

export const metadata: Metadata = {
  title: "Sharira-Sadhana",
  description:
    "The Vessel and Signal Protocol. Circadian discipline for longevity across the Yuga cycle.",
};

export default function ProtocolPage() {
  return (
    <>
      <ProtocolHero />
      <ProtocolSelector partners={partners} />
      <ProtocolOfferings />
      <ProtocolDisclosures />
    </>
  );
}
