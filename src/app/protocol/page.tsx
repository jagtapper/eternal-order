import type { Metadata } from "next";
import {
  ProtocolDisclosures,
  ProtocolOfferings,
} from "@/components/protocol/ProtocolOfferings";
import { ProtocolSelector } from "@/components/protocol/ProtocolSelector";
import { partners } from "@/config/commerceLinks";

export const metadata: Metadata = {
  title: "Sharira-Sadhana",
  description:
    "The Vessel and Signal Protocol. Circadian discipline and classical constitutional resilience for longevity across the Yuga cycle.",
};

export default function ProtocolPage() {
  return (
    <div className="px-5 pb-24 pt-32 md:px-8 md:pt-36">
      <div className="mx-auto max-w-[1180px]">
        <header className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
            Sharira-Sadhana
          </p>
          <p className="mt-3 font-deva text-2xl text-gold md:text-3xl">शरीर-साधना</p>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] tracking-[-0.035em] text-ivory md:text-7xl">
            The Vessel &amp; Signal Protocol
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory-dim">
            Circadian discipline and classical constitutional resilience for
            longevity across the Yuga cycle.
          </p>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-stone">
            Six states of the vessel, read through ojas, agni, sattva, and medha.
            Educational writing in classical dinacharya. The rasayanas named here
            are traditional preparations and instruments, described in
            constitutional language.
          </p>
        </header>

        <ProtocolSelector partners={partners} />
        <ProtocolOfferings />
        <ProtocolDisclosures />
      </div>
    </div>
  );
}
