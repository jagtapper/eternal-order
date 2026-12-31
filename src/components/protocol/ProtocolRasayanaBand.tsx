"use client";

import Image from "next/image";
import {
  buildTrackedUrl,
  linkSourceKeys,
  partnerAccessPaused,
  type LinkSourceKey,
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
  FULLSCRIPT_DISPENSARY_NOTE,
  TESTING_LIMITATION_NOTE,
} from "@/data/protocolDisclosures";

const linkSourceLabels: Record<LinkSourceKey, string> = {
  fullscript: "Fullscript dispensary",
  thorne: "Thorne dispensary",
};

const catalogLinks = [
  {
    label: "Fullscript dispensary",
    href: "https://us.fullscript.com/s/pjagtap/shop",
  },
  {
    label: "Thorne dispensary",
    href: "https://www.thorne.com/u/eternalorder",
  },
] as const;

export function ProtocolRasayanaBand({
  partners,
}: {
  partners: Record<LinkSourceKey, PartnerLink>;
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
            Classical botanicals
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory-dim">
            Curated preparations that support{" "}
            <VedicTerm id="ojas">Ojas</VedicTerm>,{" "}
            <VedicTerm id="agni">Agni</VedicTerm>, and constitutional reserve.
            Your starting plan above shows which ones fit.
          </p>
          <ProtocolRasayanaMatcher />

          <div className="mt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
              Direct links by preparation
            </p>
            <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-ivory-dim">
              {FULLSCRIPT_DISPENSARY_NOTE}
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {preparations.map((item) => {
                const href = trackedPreparationUrl(item, seasonId);
                const rowClass =
                  "protocol-product-card flex flex-col gap-3 rounded-2xl border border-ivory/12 bg-ink/45 px-3 py-3 text-[14px] text-ivory backdrop-blur-sm sm:flex-row sm:items-center sm:px-4";
                const body = (
                  <>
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
                    {href ? (
                      <span className="inline-flex w-fit shrink-0 rounded-full bg-gold px-3 py-1.5 text-[12px] tracking-[0.04em] text-ink sm:ml-auto">
                        Get {item.name} ↗
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone sm:ml-auto">
                        Partner access opening soon
                      </span>
                    )}
                  </>
                );
                return (
                  <li key={item.id}>
                    {href ? (
                      <ProtocolCommerceLink
                        id={item.slug}
                        href={href}
                        rel="sponsored noopener noreferrer"
                        event="protocol_affiliate_click"
                        params={{
                          partner: item.partnerName,
                          botanical: item.name,
                          season_id: seasonId,
                        }}
                        className={`${rowClass} transition-colors duration-500 hover:border-gold/45 hover:text-gold`}
                      >
                        {body}
                      </ProtocolCommerceLink>
                    ) : (
                      <div id={item.slug} className={rowClass}>
                        {body}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-8 rounded-2xl border border-ivory/12 bg-ink/45 px-4 py-4 backdrop-blur-sm">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
              Browse the full catalog
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {catalogLinks.map((item) => {
                const href = partnerAccessPaused
                  ? ""
                  : buildTrackedUrl(item.href, seasonId, "catalog");
                return (
                  <li key={item.href}>
                    {href ? (
                      <ProtocolCommerceLink
                        href={href}
                        rel="sponsored noopener noreferrer"
                        event="protocol_affiliate_click"
                        params={{
                          partner: item.label,
                          botanical: "Full catalog",
                          season_id: seasonId,
                        }}
                        className="text-[13px] text-ivory-dim transition-colors duration-500 hover:text-gold"
                      >
                        {item.label} ↗
                      </ProtocolCommerceLink>
                    ) : (
                      <span className="text-[13px] text-ivory-dim">{item.label}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
              Where these links go
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
              {linkSourceKeys.map((key) => {
                const source = partners[key];
                const href = partnerAccessPaused
                  ? ""
                  : buildTrackedUrl(source.href, seasonId, key);
                return (
                  <li key={key}>
                    {href ? (
                      <ProtocolCommerceLink
                        href={href}
                        rel="noopener noreferrer"
                        event="protocol_affiliate_click"
                        params={{
                          partner: linkSourceLabels[key],
                          botanical: "Classical Rasayanas",
                          season_id: seasonId,
                        }}
                        className="text-[13px] text-ivory-dim transition-colors duration-500 hover:text-gold"
                      >
                        {linkSourceLabels[key]} ↗
                      </ProtocolCommerceLink>
                    ) : (
                      <span className="text-[13px] text-ivory-dim">
                        {linkSourceLabels[key]}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="mt-5 max-w-2xl text-[12px] leading-relaxed text-stone">
            {partnerAccessPaused
              ? "Partner access is opening soon. No vendor links are live on this page while affiliate approvals are under review."
              : FTC_AFFILIATE_DISCLOSURE}
          </p>
          <p className="mt-2 max-w-2xl text-[12px] leading-relaxed text-stone">
            {TESTING_LIMITATION_NOTE}
          </p>
          <p className="mt-2 max-w-2xl text-[12px] leading-relaxed text-stone">
            {DSHEA_DISCLAIMER}
          </p>
        </div>
      </div>
    </section>
  );
}
