"use client";

import Image from "next/image";
import {
  buildTrackedUrl,
  partnerKeys,
  type PartnerKey,
  type PartnerLink,
} from "@/config/commerceLinks";
import {
  preparations,
  trackedPreparationUrl,
} from "@/data/preparations";
import { ProtocolCommerceLink } from "@/components/protocol/ProtocolCommerceLink";
import { ProtocolRasayanaMatcher } from "@/components/protocol/ProtocolRasayanaMatcher";
import { VedicTerm } from "@/components/VedicTerm";
import { useProtocolSelection } from "@/components/protocol/ProtocolSelection";
import {
  DSHEA_DISCLAIMER,
  FTC_AFFILIATE_DISCLOSURE,
} from "@/data/protocolDisclosures";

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
      <div className="relative overflow-hidden">
        <Image
          src="/protocol/rasayana-botanicals.webp"
          alt="Shilajit resin in a brass dish, with roots, saffron threads, and a drop of oil on dark stone"
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover object-[70%_center]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/25"
          aria-hidden="true"
        />
        <div className="relative z-[1] mx-auto max-w-[1180px] px-5 py-12 md:px-8 md:py-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
            Personalized Inputs
          </p>
          <h2 className="mt-3 max-w-xl font-display text-3xl leading-[1.12] tracking-[-0.03em] text-ivory md:text-4xl">
            Classical botanicals and daily ritual tools
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory-dim">
            Curated partner preparations and practice tools that support{" "}
            <VedicTerm id="ojas">Ojas</VedicTerm>,{" "}
            <VedicTerm id="agni">Agni</VedicTerm>, and constitutional reserve.
            Your starting plan above shows which ones fit.
          </p>
          <ProtocolRasayanaMatcher />

          <div className="mt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
              Direct links by preparation
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {preparations.map((item) => (
                <li key={item.id}>
                  <ProtocolCommerceLink
                    href={trackedPreparationUrl(item, seasonId)}
                    rel="sponsored noopener noreferrer"
                    event="protocol_affiliate_click"
                    params={{
                      partner: item.partnerName,
                      botanical: item.name,
                      season_id: seasonId,
                    }}
                    className="flex flex-col gap-3 rounded-2xl border border-ivory/12 bg-ink/45 px-3 py-3 text-[14px] text-ivory backdrop-blur-sm transition-colors duration-500 hover:border-gold/45 hover:text-gold sm:flex-row sm:items-center sm:px-4"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-gold/25 bg-ink sm:h-16 sm:w-16">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="128px"
                          className="object-cover"
                        />
                      </span>
                      <span className="min-w-0">
                        {item.name}
                        <span className="mt-0.5 block text-[12px] text-stone">
                          {item.partnerName}
                        </span>
                      </span>
                    </span>
                    <span className="inline-flex w-fit shrink-0 rounded-full bg-gold px-3 py-1.5 text-[12px] tracking-[0.04em] text-ink sm:ml-auto">
                      Get {item.name} ↗
                    </span>
                  </ProtocolCommerceLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
              Vetted partner apothecaries
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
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
                      className="text-[13px] text-ivory-dim transition-colors duration-500 hover:text-gold"
                    >
                      {partnerLabels[key]} ↗
                    </ProtocolCommerceLink>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="mt-5 max-w-2xl text-[12px] leading-relaxed text-stone">
            {FTC_AFFILIATE_DISCLOSURE}
          </p>
          <p className="mt-2 max-w-2xl text-[12px] leading-relaxed text-stone">
            {DSHEA_DISCLAIMER}
          </p>
        </div>
      </div>
    </section>
  );
}
