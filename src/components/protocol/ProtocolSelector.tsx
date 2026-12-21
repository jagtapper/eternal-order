"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  buildTrackedUrl,
  partnerAccessPaused,
  partnerKeys,
  type PartnerKey,
  type PartnerLink,
} from "@/config/commerceLinks";
import { defaultProtocolId, protocols, type ProtocolId } from "@/data/protocols";
import { Reveal } from "@/components/protocol/Reveal";
import { VedicTerm, VedicText } from "@/components/VedicTerm";
import { ProtocolCommerceLink } from "@/components/protocol/ProtocolCommerceLink";
import { trackProtocolEvent } from "@/lib/protocolAnalytics";

const partnerLabels: Record<PartnerKey, string> = {
  banyan: "Banyan Botanicals",
  shilajit: "Pure Himalayan Shilajit",
  maharishi: "Maharishi Ayurveda",
  srisri: "Sri Sri Tattva",
};

export function ProtocolSelector({
  partners,
}: {
  partners: Record<PartnerKey, PartnerLink>;
}) {
  const [activeId, setActiveId] = useState<ProtocolId>(defaultProtocolId);
  const active = protocols.find((state) => state.id === activeId) ?? protocols[0];

  useEffect(() => {
    const tab = document.getElementById(`protocol-tab-${activeId}`);
    const scroller = tab?.parentElement?.parentElement;
    if (!tab || !scroller) return;
    const left = tab.offsetLeft - (scroller.clientWidth - tab.offsetWidth) / 2;
    scroller.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [activeId]);

  function move(from: ProtocolId, direction: 1 | -1 | "start" | "end") {
    const index = protocols.findIndex((state) => state.id === from);
    const next =
      direction === "start"
        ? 0
        : direction === "end"
          ? protocols.length - 1
          : (index + direction + protocols.length) % protocols.length;
    const id = protocols[next].id;
    setActiveId(id);
    document.getElementById(`protocol-tab-${id}`)?.focus();
  }

  return (
    <>
      <section id="states" className="scroll-mt-28 px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-[1180px]">
          <Reveal>
            <h2 className="max-w-xl font-display text-3xl leading-[1.15] tracking-[-0.03em] text-ivory md:text-5xl">
              Choose what best fits your current season
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory-dim">
              Select the operating constraint most applicable to your daily routine
              right now.
            </p>
            <div className="mt-8 overflow-x-auto pb-2 md:overflow-visible">
              <div
                role="tablist"
                aria-label="Current season"
                className="flex w-max gap-2 md:grid md:w-full md:grid-cols-3 md:gap-3 lg:grid-cols-6"
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                    event.preventDefault();
                    move(activeId, 1);
                  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                    event.preventDefault();
                    move(activeId, -1);
                  } else if (event.key === "Home") {
                    event.preventDefault();
                    move(activeId, "start");
                  } else if (event.key === "End") {
                    event.preventDefault();
                    move(activeId, "end");
                  }
                }}
              >
                {protocols.map((state) => {
                  const selected = state.id === active.id;
                  return (
                    <button
                      key={state.id}
                      id={`protocol-tab-${state.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`protocol-panel-${state.id}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => {
                        setActiveId(state.id);
                        trackProtocolEvent("protocol_season_select", {
                          season_id: state.id,
                          season_label: state.situation,
                          yuga_label: state.epoch,
                        });
                      }}
                      className={`min-w-[11.5rem] shrink-0 rounded-2xl border px-4 py-3 text-left transition-colors duration-500 md:min-w-0 ${
                        selected
                          ? "border-gold bg-gold/10 text-ivory"
                          : "border-ivory/12 text-stone hover:border-ivory/25 hover:text-ivory-dim"
                      }`}
                    >
                      <span
                        className={`block text-[15px] leading-snug ${
                          selected ? "text-ivory" : "text-ivory-dim"
                        }`}
                      >
                        {state.situation}
                      </span>
                      <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-gold/80">
                        {state.epoch}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <div
              role="tabpanel"
              id={`protocol-panel-${active.id}`}
              aria-labelledby={`protocol-tab-${active.id}`}
            >
              <h3 className="max-w-3xl font-display text-3xl leading-[1.15] tracking-[-0.03em] text-ivory md:text-5xl">
                <VedicText text={active.headline} />
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory-dim">
                <VedicText text={active.summary} />
              </p>

              <div className="mt-10 grid gap-4 lg:grid-cols-2">
                <article className="rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-7 md:py-7">
                  <h4 className="font-display text-2xl tracking-tight text-ivory">
                    Daily Rhythm (4 Steps)
                  </h4>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                    <VedicTerm id="dinacharya">Dinacharya</VedicTerm>
                  </p>
                  <ol className="mt-6 space-y-5">
                    {active.dinacharya.map((step, index) => (
                      <li key={`${active.id}-${step.anchor}-${index}`} className="flex gap-4">
                        <span className="mt-0.5 font-mono text-[11px] text-gold">
                          0{index + 1}
                        </span>
                        <span>
                          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                            {step.anchor}
                          </span>
                          <span className="mt-1 block text-[15px] leading-relaxed text-ivory-dim">
                            <VedicText text={step.text} />
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </article>

                <article className="rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-7 md:py-7">
                  <h4 className="font-display text-2xl tracking-tight text-ivory">
                    Botanical Support
                  </h4>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                    <VedicTerm id="rasayana">Rasayana</VedicTerm>
                  </p>
                  <ul className="mt-6 space-y-5">
                    {active.rasayanas.map((item) => (
                      <li key={`${active.id}-${item.name}`}>
                        <p className="text-[15px] leading-snug text-ivory">{item.role}</p>
                        <p className="mt-1 font-display text-lg text-ivory-dim">{item.name}</p>
                        <p className="mt-1 text-[13px] leading-relaxed text-stone">
                          <VedicText text={item.note} />
                        </p>
                        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-dim">
                          With / <VedicTerm id="anupana">Anupana</VedicTerm>
                          <span className="mx-1.5 text-ivory/25">/</span>
                          <span className="normal-case tracking-normal">{item.anupana}</span>
                        </p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-dim">
                          Timing
                          <span className="mx-1.5 text-ivory/25">/</span>
                          <span className="normal-case tracking-normal">{item.timing}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>

              <p className="mt-6 text-[13px] leading-relaxed text-stone">
                For the full printable guide, see the{" "}
                <a href="#codex" className="text-gold transition-colors hover:text-ivory">
                  Codex
                </a>
                . For sourcing, see the{" "}
                <a href="#rasayana" className="text-gold transition-colors hover:text-ivory">
                  vetted botanicals
                </a>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="rasayana" className="scroll-mt-28">
        <div className="relative min-h-[34rem] overflow-hidden md:min-h-[40rem]">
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
          <div className="relative z-[1] mx-auto flex min-h-[34rem] max-w-[1180px] flex-col justify-end px-5 py-12 md:min-h-[40rem] md:px-8 md:py-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
              Classical <VedicTerm id="rasayana">Rasayanas</VedicTerm>
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              {partnerKeys.map((key) => {
                const partner = partners[key];
                const href = partnerAccessPaused
                  ? ""
                  : buildTrackedUrl(partner.href, active.id, key);
                return (
                  <li key={key} className="flex flex-col gap-1">
                    <span className="text-[15px] text-ivory-dim">
                      {partnerLabels[key]}
                    </span>
                    {href ? (
                      <ProtocolCommerceLink
                        href={href}
                        rel="noopener noreferrer sponsored"
                        event="protocol_affiliate_click"
                        params={{
                          partner: partnerLabels[key],
                          botanical: "Classical Rasayanas",
                          season_id: active.id,
                        }}
                        className="text-[15px] text-ivory transition-colors duration-500 hover:text-gold"
                      >
                        {partnerLabels[key]}
                      </ProtocolCommerceLink>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                        Partner access opening soon
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 max-w-md text-[12px] leading-relaxed text-stone">
              Partner access is opening soon. No vendor links are live on this
              page while affiliate approvals are under review.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
