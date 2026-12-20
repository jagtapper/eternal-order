"use client";

import Image from "next/image";
import {
  buildTrackedUrl,
  partnerKeys,
  type PartnerKey,
  type PartnerLink,
} from "@/config/commerceLinks";
import { ProtocolCommerceLink } from "@/components/protocol/ProtocolCommerceLink";
import { VedicTerm } from "@/components/VedicTerm";
import { useProtocolSelection } from "@/components/protocol/ProtocolSelection";

const partnerLabels: Record<PartnerKey, string> = {
  banyan: "Banyan Botanicals",
  shilajit: "Pure Himalayan Shilajit",
  maharishi: "Maharishi Ayurveda",
  srisri: "Sri Sri Tattva",
};

export function ProtocolRasayanaBand({
  partners,
}: {
  partners: Record<PartnerKey, PartnerLink>;
}) {
  const seasonId = useProtocolSelection()?.activeId ?? "vessel";

  return (
    <section id="rasayana" className="scroll-mt-28">
      <div className="relative min-h-[26rem] overflow-hidden md:min-h-[30rem]">
        <Image
          src="/protocol/rasayana-botanicals.webp"
          alt="Shilajit resin in a brass dish, with roots, saffron threads, and a drop of oil on dark stone"
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover object-[70%_center]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/15"
          aria-hidden="true"
        />
        <div className="relative z-[1] mx-auto flex min-h-[26rem] max-w-[1180px] flex-col justify-end px-5 py-10 md:min-h-[30rem] md:px-8 md:py-12">
          <h2 className="max-w-xl font-display text-3xl leading-[1.12] tracking-[-0.03em] text-ivory md:text-4xl">
            Tier 2 · Daily inputs: classical{" "}
            <VedicTerm id="rasayana">Rasayanas</VedicTerm>
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory-dim">
            Curated partner preparations that support{" "}
            <VedicTerm id="ojas">Ojas</VedicTerm>,{" "}
            <VedicTerm id="agni">Agni</VedicTerm>, and constitutional reserve.
            Your starting plan above shows which ones fit.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {partnerKeys.map((key) => {
              const partner = partners[key];
              const href = buildTrackedUrl(partner.href, seasonId, key);
              return (
                <li key={key}>
                  <ProtocolCommerceLink
                    href={href}
                    rel="sponsored noopener noreferrer"
                    event="protocol_affiliate_click"
                    params={{
                      partner: partnerLabels[key],
                      botanical: "Classical Rasayanas",
                      season_id: seasonId,
                    }}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-ivory/12 bg-ink/45 px-4 py-3.5 text-[15px] text-ivory backdrop-blur-sm transition-colors duration-500 hover:border-gold/45 hover:text-gold"
                  >
                    <span>{partnerLabels[key]}</span>
                    <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">
                      Partner link ↗
                    </span>
                  </ProtocolCommerceLink>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 max-w-md text-[12px] leading-relaxed text-stone">
            Eternal Order may earn a commission from qualifying purchases made
            through partner links, at no additional cost.
          </p>
        </div>
      </div>
    </section>
  );
}
