"use client";

import Image from "next/image";
import { protocols, type ProtocolId } from "@/data/protocols";
import {
  preparationForName,
  trackedPreparationUrl,
} from "@/data/preparations";
import { ProtocolCommerceLink } from "@/components/protocol/ProtocolCommerceLink";
import { vedicGlossary, type VedicGlossaryId } from "@/data/vedicGlossary";
import { Reveal } from "@/components/protocol/Reveal";
import { VedicTerm, VedicText } from "@/components/VedicTerm";
import { ProtocolAgentCue } from "@/components/protocol/ProtocolAgentCue";
import { useProtocolSelection } from "@/components/protocol/ProtocolSelection";
import { trackProtocolEvent } from "@/lib/protocolAnalytics";

function EpochLabel({ epoch }: { epoch: string }) {
  const [term, ...rest] = epoch.split(" · ");
  const key = term.toLowerCase() as VedicGlossaryId;
  const known = key in vedicGlossary;
  return (
    <>
      {known ? <VedicTerm id={key}>{term}</VedicTerm> : term}
      {rest.length ? ` · ${rest.join(" · ")}` : null}
    </>
  );
}

export function ProtocolSelector() {
  const selection = useProtocolSelection();
  const activeId = selection?.activeId ?? null;
  const active = protocols.find((state) => state.id === activeId) ?? null;

  function select(id: ProtocolId, situation: string, epoch: string) {
    selection?.setActiveId(id);
    trackProtocolEvent("protocol_season_select", {
      season_id: id,
      season_label: situation,
      yuga_label: epoch,
    });
  }

  function move(from: ProtocolId | null, direction: 1 | -1 | "start" | "end") {
    const index = from ? protocols.findIndex((state) => state.id === from) : -1;
    const next =
      direction === "start"
        ? 0
        : direction === "end"
          ? protocols.length - 1
          : index < 0
            ? direction === 1
              ? 0
              : protocols.length - 1
            : (index + direction + protocols.length) % protocols.length;
    const state = protocols[next];
    select(state.id, state.situation, state.epoch);
    document.getElementById(`protocol-tab-${state.id}`)?.focus();
  }

  return (
    <section id="states" className="scroll-mt-28 px-5 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <h2 className="max-w-3xl font-display text-3xl leading-[1.15] tracking-[-0.03em] text-ivory md:text-5xl">
            What is most applicable to you right now?
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory-dim">
            Pick the description that best matches your daily routine right now.
          </p>
          <div className="mt-8">
            <div
              role="tablist"
              aria-label="Daily routine starting points"
              className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"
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
              {protocols.map((state, index) => {
                const selected = state.id === activeId;
                const tabbable = selected || (!activeId && index === 0);
                return (
                  <button
                    key={state.id}
                    id={`protocol-tab-${state.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`protocol-panel-${state.id}`}
                    tabIndex={tabbable ? 0 : -1}
                    onClick={() => select(state.id, state.situation, state.epoch)}
                    className={`group overflow-hidden rounded-2xl border bg-surface text-left transition-colors duration-500 ${
                      selected
                        ? "border-gold bg-gold/10 text-ivory"
                        : "border-ivory/12 text-stone hover:border-gold/55 hover:text-ivory-dim"
                    }`}
                  >
                    <span className="relative block aspect-[16/10] overflow-hidden">
                      <Image
                        src={state.cardImage}
                        alt={state.cardAlt}
                        fill
                        sizes="(max-width: 767px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                      <span
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface to-transparent"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="block px-3 py-3 md:px-4">
                      <span
                        className={`block text-[14px] leading-snug md:text-[16px] ${
                          selected ? "text-ivory" : "text-ivory-dim"
                        }`}
                      >
                        {state.situation}
                      </span>
                      <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-gold/80">
                        <EpochLabel epoch={state.epoch} />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-8">
          {active ? (
            <div
              role="tabpanel"
              id={`protocol-panel-${active.id}`}
              aria-labelledby={`protocol-tab-${active.id}`}
            >
              <p className="max-w-2xl text-base leading-relaxed text-ivory-dim">
                <VedicText text={active.summary} />
              </p>

              <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-2">
                <article className="flex h-full flex-col rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-7 md:py-7">
                  <h3 className="font-display text-2xl tracking-tight text-ivory">
                    Daily Rhythm
                  </h3>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                    <VedicTerm id="dinacharya">Dinacharya</VedicTerm>
                  </p>
                  <ol className="mt-5 space-y-4">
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

                <article className="flex h-full flex-col rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-7 md:py-7">
                  <h3 className="font-display text-2xl tracking-tight text-ivory">
                    Botanical Support
                  </h3>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                    <VedicTerm id="rasayana">Rasayana</VedicTerm>
                  </p>
                  <ul className="mt-5 space-y-4">
                    {active.rasayanas.map((item) => {
                      const preparation = preparationForName(item.name);
                      return (
                      <li key={`${active.id}-${item.name}`}>
                        <p className="text-[15px] leading-snug text-ivory">{item.role}</p>
                        <div className="mt-2 flex items-center gap-3">
                          {preparation ? (
                            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-gold/25 bg-ink">
                              <Image
                                src={preparation.image}
                                alt={preparation.imageAlt}
                                fill
                                sizes="112px"
                                className="object-cover"
                              />
                            </span>
                          ) : null}
                          <p className="font-display text-lg text-ivory-dim">{item.name}</p>
                        </div>
                        <p className="mt-1 text-[13px] leading-relaxed text-stone">
                          <VedicText text={item.note} />
                        </p>
                        {preparation ? (
                          trackedPreparationUrl(preparation, active.id) ? (
                            <ProtocolCommerceLink
                              href={trackedPreparationUrl(preparation, active.id)}
                              rel="sponsored noopener noreferrer"
                              event="protocol_affiliate_click"
                              params={{
                                partner: preparation.partnerName,
                                botanical: preparation.name,
                                season_id: active.id,
                              }}
                              className="mt-3 inline-flex items-center rounded-full bg-gold px-4 py-2 text-[13px] tracking-[0.04em] text-ink transition-colors duration-500 hover:bg-[#e4a05a]"
                            >
                              Get {preparation.name} at {preparation.partnerName} ↗
                            </ProtocolCommerceLink>
                          ) : (
                            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                              Partner access opening soon
                            </p>
                          )
                        ) : null}
                        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-dim">
                          With / <VedicTerm id="anupana">Anupana</VedicTerm>
                          <span className="mx-1.5 text-ivory/25">/</span>
                          <span className="normal-case tracking-normal">{item.anupana}</span>
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-dim">
                          Timing
                          <span className="mx-1.5 text-ivory/25">/</span>
                          <span className="normal-case tracking-normal">{item.timing}</span>
                        </p>
                      </li>
                      );
                    })}
                  </ul>
                </article>
              </div>

              <p className="mt-6 text-[15px] leading-relaxed text-ivory-dim">
                This is your tailored starting plan.{" "}
                <a href="#rasayana" className="text-gold transition-colors hover:text-ivory">
                  Open the matching partner products →
                </a>
              </p>
            </div>
          ) : (
            <div className="rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-7">
              <p className="max-w-2xl text-[15px] leading-relaxed text-ivory-dim">
                Choose one of the six starting points above to see your daily
                rhythm and matching botanical support.
              </p>
            </div>
          )}

          <div className="sr-only">
            {protocols.map((state) => (
              <article key={state.id}>
                <h3>
                  {state.situation} ({state.epoch})
                </h3>
                <p>{state.summary}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <ProtocolAgentCue />
      </div>
    </section>
  );
}
