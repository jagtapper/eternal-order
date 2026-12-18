"use client";

import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { buildTrackedUrl, type PartnerLink, type PartnerKey } from "@/config/commerceLinks";
import {
  constitutionalTerms,
  defaultProtocolId,
  protocols,
  type ProtocolId,
} from "@/data/protocols";

type Props = {
  partners: Record<PartnerKey, PartnerLink>;
};

export function ProtocolSelector({ partners }: Props) {
  const [activeId, setActiveId] = useState<ProtocolId>(defaultProtocolId);
  const active = protocols.find((state) => state.id === activeId) ?? protocols[0];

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
    <section className="mt-16" aria-labelledby="protocol-states-heading">
      <div className="flex items-end justify-between gap-6">
        <h2
          id="protocol-states-heading"
          className="font-display text-3xl tracking-[-0.03em] text-ivory md:text-4xl"
        >
          Six states
        </h2>
        <p className="hidden max-w-xs text-right text-[13px] leading-snug text-stone sm:block">
          Choose the day you are actually in.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Sharira-Sadhana states"
        className="mt-6 flex gap-2 overflow-x-auto pb-1 md:grid md:grid-cols-6 md:overflow-visible"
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
              onClick={() => setActiveId(state.id)}
              className={`min-w-[9.25rem] shrink-0 rounded-2xl border px-3 py-3 text-left transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:min-w-0 ${
                selected
                  ? "border-gold/45 bg-gold/10 text-ivory"
                  : "border-ivory/10 bg-ink/30 text-ivory-dim hover:border-ivory/20 hover:text-ivory"
              }`}
            >
              <span
                className={`block font-mono text-[10px] uppercase tracking-[0.16em] ${
                  selected ? "text-gold" : "text-stone"
                }`}
              >
                {state.kicker}
              </span>
              <span className="mt-1 block font-display text-[15px] leading-tight tracking-tight md:text-base">
                {state.title}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`protocol-panel-${active.id}`}
        aria-labelledby={`protocol-tab-${active.id}`}
        className="mt-4 rounded-[1.75rem] border border-ivory/10 bg-surface px-5 py-7 md:px-8 md:py-9"
      >
        <p className="font-deva text-2xl text-gold">{active.sanskrit}</p>
        <h3 className="mt-2 font-display text-3xl tracking-[-0.03em] text-ivory md:text-5xl">
          {active.title}
        </h3>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory-dim">
          {active.summary}
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
              Constitutional focus
            </h4>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {active.focus.map((item) => (
                <div
                  key={item.term}
                  className="rounded-2xl border border-ivory/8 bg-ink/40 px-4 py-4"
                >
                  <dt className="font-display text-xl text-ivory">
                    {item.term}
                    <span className="ml-2 font-deva text-base text-gold">
                      {constitutionalTerms[item.term]}
                    </span>
                  </dt>
                  <dd className="mt-2 text-[14px] leading-relaxed text-stone">
                    {item.body}
                  </dd>
                </div>
              ))}
            </dl>

            <h4 className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
              Daily dinacharya
            </h4>
            <ol className="mt-4 space-y-3">
              {active.dinacharya.map((cue, index) => (
                <li key={cue} className="flex gap-4 text-[15px] leading-relaxed text-ivory-dim">
                  <span className="mt-0.5 font-mono text-[11px] text-gold">
                    0{index + 1}
                  </span>
                  <span>{cue}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
              Classical rasayanas
            </h4>
            <ul className="mt-4 divide-y divide-ivory/10 border-y border-ivory/10">
              {active.rasayanas.map((item) => (
                <li key={item.name} className="py-4">
                  <p className="font-display text-xl text-ivory">{item.name}</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-ivory-dim">
                    {item.note}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                    Anupana
                    <span className="mx-1.5 normal-case tracking-normal text-ivory/25">
                      /
                    </span>
                    <span className="normal-case tracking-normal text-ivory-dim">
                      {item.anupana}
                    </span>
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                    Timing
                    <span className="mx-1.5 normal-case tracking-normal text-ivory/25">
                      /
                    </span>
                    <span className="normal-case tracking-normal text-ivory-dim">
                      {item.timing}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[12px] leading-relaxed text-stone">
              Traditional anupana and timing, as education in classical dinacharya.
              Follow each partner&apos;s labeled serving.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-ivory/10 pt-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
              Partners for this state
            </h4>
            <p className="max-w-md text-[12px] leading-relaxed text-stone">
              Partner links. Eternal Order may earn a commission on a qualifying
              purchase, at no additional cost.
            </p>
          </div>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {active.partners.map((item) => {
              const partner = partners[item.partner];
              const href = buildTrackedUrl(partner.href, active.id, item.lens);
              return (
                <li key={`${active.id}-${item.lens}`}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-ivory/10 bg-ink/35 px-4 py-4 transition-colors duration-500 hover:border-gold/40"
                  >
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                        {partner.name}
                      </span>
                      <span className="mt-1.5 block font-display text-lg leading-snug text-ivory">
                        {item.offering}
                      </span>
                      <span className="mt-1.5 block text-[13px] leading-relaxed text-stone">
                        {item.note}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      weight="light"
                      className="mt-1 shrink-0 text-gold transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-px"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
