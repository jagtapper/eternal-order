import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import {
  buildTrackedUrl,
  codexPriceUsd,
  commerceLinks,
  formatCodexPrice,
  partners,
} from "@/config/commerceLinks";
import { ProtocolCommerceLink } from "@/components/protocol/ProtocolCommerceLink";
import { ProtocolRasayanaBand } from "@/components/protocol/ProtocolRasayanaBand";
import { Reveal } from "@/components/protocol/Reveal";
import { VedicTerm, VedicText } from "@/components/VedicTerm";
import {
  DSHEA_DISCLAIMER,
  FTC_AFFILIATE_DISCLOSURE,
} from "@/data/protocolDisclosures";
import { ARTIFACT_PRICE_LABEL } from "@/lib/protocolJson";

const actionClass =
  "group inline-flex items-center gap-3 rounded-full bg-gold px-5 py-2.5 text-[13px] tracking-[0.04em] text-ink transition-colors duration-500 hover:bg-[#e4a05a] motion-reduce:transition-none";

function TrackedAction({
  href,
  children,
  event,
  params,
}: {
  href: string;
  children: string;
  event?: string;
  params?: Record<string, string | number>;
}) {
  if (!event || !params) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={actionClass}>
        <span>{children}</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/10">
          <ArrowUpRight size={14} weight="light" />
        </span>
      </a>
    );
  }
  return (
    <ProtocolCommerceLink
      href={href}
      event={event}
      params={params}
      className={actionClass}
      showArrow
    >
      <span>{children}</span>
    </ProtocolCommerceLink>
  );
}

function Pending({ children }: { children: string }) {
  return (
    <p className="inline-flex items-center rounded-full border border-ivory/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
      {children}
    </p>
  );
}

function tracked(url: string | null, protocolId: string, lens: string) {
  if (!url) return "";
  return buildTrackedUrl(url, protocolId, lens);
}

const plates = [
  {
    title: "Sri Yantra",
    href: tracked(commerceLinks.sriYantra, "vessel", "sriyantra"),
    action: "View the Sri Yantra",
    crop: "object-[70%_42%]",
  },
  {
    title: "Maha-Yuga Wheel",
    href: tracked(commerceLinks.yugaWheel, "vessel", "yugawheel"),
    action: "View the Yuga Wheel",
    crop: "object-[82%_48%]",
  },
] as const;

const codexBullets = [
  "Full printable daily rhythm across all six starting points",
  "Circadian timing, seasonal adjustments, and constitutional foundations",
  "Three lossless practice audio tracks included with instant download",
] as const;

export function ProtocolOfferings() {
  const codexHref = tracked(commerceLinks.codex, "satya-baseline", "codex");
  const simulatorHref = tracked(commerceLinks.simulator, "vessel", "simulator");
  const codexPrice = codexPriceUsd();

  return (
    <>
      <section id="codex" className="scroll-mt-28 border-t border-ivory/10">
        <div className="grid md:grid-cols-2">
          <div className="group relative min-h-[18rem] overflow-hidden border-gold/30 md:min-h-[500px] md:max-h-[560px] md:border-r">
            <Image
              src="/protocol/codex-edition.webp"
              alt="A black clothbound codex with a gold orbital diagram, beside a brass tuning fork"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <span
              className="pointer-events-none absolute inset-3 border border-gold/25 md:inset-5"
              aria-hidden="true"
            />
          </div>
          <Reveal className="flex items-center">
            <div className="w-full px-5 py-12 md:px-14 md:py-14 lg:px-20">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
                Tier 1 · The Blueprint
              </p>
              <h2 className="mt-3 max-w-[14ch] font-display text-4xl leading-[1.08] tracking-[-0.03em] text-ivory md:text-5xl">
                <VedicText text="Satya Longevity & Circadian Codex" />
              </h2>
              <ul className="mt-5 max-w-md space-y-2.5 text-[15px] leading-relaxed text-stone">
                {codexBullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 font-display text-5xl tracking-[-0.04em] text-ivory">
                {formatCodexPrice(codexPrice)}
              </p>
              <div className="mt-6">
                {codexHref ? (
                  <TrackedAction
                    href={codexHref}
                    event="protocol_codex_click"
                    params={{ price_usd: codexPrice, source_section: "codex" }}
                  >
                    Receive the Codex
                  </TrackedAction>
                ) : (
                  <Pending>Launching Soon</Pending>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ProtocolRasayanaBand partners={partners} />

      <section id="artifacts" className="scroll-mt-28">
        <div className="relative h-[44vh] min-h-[20rem] overflow-hidden md:h-[48vh]">
          <Image
            src="/protocol/metal-artifacts-gallery.webp"
            alt="A square brushed-metal plate etched with gold circles, mounted on a dark wall"
            fill
            sizes="100vw"
            loading="lazy"
            className="object-cover object-[78%_center]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-ink via-ink/55 to-transparent"
            aria-hidden="true"
          />
          <div className="relative z-[1] mx-auto flex h-full max-w-[1180px] flex-col justify-end px-5 pb-10 md:px-8 md:pb-12">
            <h2 className="max-w-[16ch] font-display text-3xl leading-[1.08] tracking-[-0.03em] text-ivory md:text-5xl">
              Tier 3 · Environment anchors:{" "}
              <VedicText text="Yantra & Yuga Plates" />
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory-dim">
              3mm brushed-aluminum <VedicTerm id="sri-yantra">Sri Yantra</VedicTerm>{" "}
              and <VedicTerm id="maha-yuga">Maha-Yuga</VedicTerm> Wheel (16×20 in)
              — a fixed point of regard in the room where you keep your practice.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-[1180px] gap-px bg-ivory/10 px-5 py-px md:grid-cols-2 md:px-8">
          {plates.map((plate) => (
            <Reveal key={plate.title}>
              <article className="bg-ink px-6 py-8 md:px-8 md:py-10">
                <div className="relative mb-6 h-40 overflow-hidden rounded-2xl border border-ivory/10">
                  <Image
                    src="/protocol/metal-artifacts-gallery.webp"
                    alt={`${plate.title} plate on a dark wall`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={`object-cover ${plate.crop}`}
                  />
                </div>
                <h3 className="font-display text-3xl tracking-tight text-ivory">
                  <VedicText text={plate.title} />
                </h3>
                <p className="mt-3 font-display text-4xl tracking-[-0.04em] text-ivory">
                  {ARTIFACT_PRICE_LABEL}
                </p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                  16×20 in · 3mm Brushed Aluminum
                </p>
                <div className="mt-8">
                  {plate.href ? (
                    <TrackedAction
                      href={plate.href}
                      event="protocol_artifact_click"
                      params={{ artifact_name: plate.title }}
                    >
                      {plate.action}
                    </TrackedAction>
                  ) : (
                    <Pending>Coming Soon</Pending>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="simulator" className="scroll-mt-28 border-t border-ivory/10">
        <Reveal>
          <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8 md:py-12">
            <p className="font-display text-2xl tracking-[-0.02em] text-ivory md:text-3xl">
              An interactive reading of the <VedicText text="Yuga" /> cycle.
            </p>
            <div className="shrink-0">
              {simulatorHref ? (
                <TrackedAction href={simulatorHref}>Open the simulator</TrackedAction>
              ) : (
                <Pending>Opening Soon</Pending>
              )}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

export function ProtocolDisclosures() {
  return (
    <section
      aria-labelledby="protocol-disclosures"
      className="mt-4 border-t border-ivory/10 px-5 py-12 md:px-8"
    >
      <div className="mx-auto grid max-w-[1180px] gap-6 md:grid-cols-2">
        <h2 id="protocol-disclosures" className="sr-only">
          Disclosures
        </h2>
        <p className="text-[12px] leading-relaxed text-stone">{DSHEA_DISCLAIMER}</p>
        <p className="text-[12px] leading-relaxed text-stone">
          {FTC_AFFILIATE_DISCLOSURE}
        </p>
      </div>
    </section>
  );
}
