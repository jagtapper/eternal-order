"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  buildTrackedUrl,
  partnerKeys,
  type PartnerKey,
  type PartnerLink,
} from "@/config/commerceLinks";
import {
  constitutionalTerms,
  defaultProtocolId,
  protocols,
  type ProtocolId,
} from "@/data/protocols";
import { Reveal } from "@/components/protocol/Reveal";
import { VedicTerm, VedicText } from "@/components/VedicTerm";
import { constitutionalTermKey } from "@/data/vedicGlossary";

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
  const listRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const active = protocols.find((state) => state.id === activeId) ?? protocols[0];

  useEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) return;

    const measure = () => {
      const button = list.querySelector<HTMLElement>('[aria-selected="true"]');
      if (!button) return;
      indicator.style.left = `${button.offsetLeft}px`;
      indicator.style.width = `${button.offsetWidth}px`;
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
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
            <div className="overflow-x-auto pb-1">
              <div
                ref={listRef}
                role="tablist"
                aria-label="Sharira-Sadhana states"
                className="relative flex w-max gap-7 md:w-full md:justify-between"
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
                <span
                  ref={indicatorRef}
                  aria-hidden="true"
                  className="absolute bottom-0 h-px bg-gold transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none"
                />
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
                      onClick={() => setActiveId(state.id)}
                      className={`shrink-0 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-500 ${
                        selected ? "text-ivory" : "text-stone hover:text-ivory-dim"
                      }`}
                    >
                      {state.kicker}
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
              className="border-t border-ivory/10 pt-10"
            >
              <p className="max-w-2xl font-display text-3xl leading-[1.2] tracking-[-0.03em] text-ivory md:text-5xl">
                <VedicText text={active.line} />
              </p>
              <ul className="relative z-10 mt-8 flex flex-wrap gap-2">
                {active.focus.map((item) => (
                  <li
                    key={item.term}
                    className="rounded-full border border-ivory/12 px-3.5 py-2"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                      <VedicTerm name={constitutionalTermKey[item.term]}>
                        {item.term}
                      </VedicTerm>
                    </span>
                    <span className="sr-only">{constitutionalTerms[item.term]}</span>
                    <span className="ml-2 text-[13px] text-ivory-dim">{item.cue}</span>
                  </li>
                ))}
              </ul>

              <details key={active.id} className="group mt-8 max-w-2xl border-t border-ivory/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-gold [&::-webkit-details-marker]:hidden">
                  Read daily rhythm &amp;{" "}
                  <VedicTerm name="rasayana">rasayana</VedicTerm> protocol
                  <span
                    aria-hidden="true"
                    className="text-ivory/40 transition-transform duration-500 group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <div className="grid gap-8 pb-2 md:grid-cols-2">
                  <div>
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                      <VedicTerm name="dinacharya">Dinacharya</VedicTerm>
                    </p>
                    <ol className="space-y-3">
                      {active.dinacharya.map((cue, index) => (
                        <li
                          key={cue}
                          className="flex gap-3 text-[14px] leading-relaxed text-ivory-dim"
                        >
                          <span className="font-mono text-[10px] text-gold">0{index + 1}</span>
                          <span>
                            <VedicText text={cue} />
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <ul className="space-y-4">
                    {active.rasayanas.map((item) => (
                      <li key={item.name}>
                        <p className="font-display text-lg text-ivory">{item.name}</p>
                        <p className="mt-1 text-[13px] leading-relaxed text-stone">
                          <VedicText text={item.note} />
                        </p>
                        <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-dim">
                          <VedicTerm name="anupana">Anupana</VedicTerm>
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
                </div>
              </details>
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
              Classical <VedicTerm name="rasayana">Rasayanas</VedicTerm>
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              {partnerKeys.map((key) => {
                const partner = partners[key];
                const href = buildTrackedUrl(partner.href, active.id, key);
                return (
                  <li key={key}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="text-[15px] text-ivory transition-colors duration-500 hover:text-gold"
                    >
                      {partnerLabels[key]}
                    </a>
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
    </>
  );
}
