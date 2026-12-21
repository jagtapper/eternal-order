import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import {
  buildTrackedUrl,
  codexPriceUsd,
  commerceLinks,
  formatCodexPrice,
  partnerAccessPaused,
} from "@/config/commerceLinks";
import { ProtocolCommerceLink } from "@/components/protocol/ProtocolCommerceLink";
import { Reveal } from "@/components/protocol/Reveal";
import { VedicText } from "@/components/VedicTerm";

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
  if (!url || partnerAccessPaused) return "";
  return buildTrackedUrl(url, protocolId, lens);
}

const plates = [
  {
    title: "Sri Yantra",
    href: tracked(commerceLinks.sriYantra, "vessel", "sriyantra"),
    action: "View the Sri Yantra",
  },
  {
    title: "Maha-Yuga Wheel",
    href: tracked(commerceLinks.yugaWheel, "vessel", "yugawheel"),
    action: "View the Yuga Wheel",
  },
] as const;

export function ProtocolOfferings() {
  const codexHref = tracked(commerceLinks.codex, "satya-baseline", "codex");
  const simulatorHref = tracked(commerceLinks.simulator, "vessel", "simulator");
  const codexPrice = codexPriceUsd();

  return (
    <>
      <section id="codex" className="scroll-mt-28 border-t border-ivory/10">
        <div className="grid md:grid-cols-2">
          <div className="group relative min-h-[22rem] overflow-hidden border-gold/30 md:min-h-[78vh] md:border-r">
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
            <div className="w-full px-5 py-16 md:px-14 md:py-20 lg:px-20">
              <h2 className="max-w-[12ch] font-display text-4xl leading-[1.08] tracking-[-0.03em] text-ivory md:text-5xl">
                <VedicText text="Satya Longevity & Circadian Codex" />
              </h2>
              <p className="mt-4 font-display text-xl text-ivory-dim md:text-2xl">
                + Lossless Acoustic Suite
              </p>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-stone">
                The protocol as a PDF, with three lossless practice tracks.
              </p>
              <p className="mt-10 font-display text-5xl tracking-[-0.04em] text-ivory">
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

      <section id="artifacts" className="scroll-mt-28">
        <div className="relative h-[62vh] min-h-[24rem] overflow-hidden">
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
          <div className="relative z-[1] mx-auto flex h-full max-w-[1180px] flex-col justify-end px-5 pb-12 md:px-8 md:pb-16">
            <h2 className="max-w-[10ch] font-display text-4xl leading-[1.05] tracking-[-0.03em] text-ivory md:text-6xl">
              Sacred Geometry Artifacts
            </h2>
          </div>
        </div>
        <div className="mx-auto grid max-w-[1180px] gap-px bg-ivory/10 px-5 py-px md:grid-cols-2 md:px-8">
          {plates.map((plate) => (
            <Reveal key={plate.title}>
              <article className="bg-ink px-6 py-8 md:px-8 md:py-10">
                <h3 className="font-display text-3xl tracking-tight text-ivory">
                  <VedicText text={plate.title} />
                </h3>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                  3mm Brushed Aluminum
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
                  12×12 / 16×20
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
        <p className="text-[12px] leading-relaxed text-stone">
          These statements have not been evaluated by the Food and Drug
          Administration. This page shares educational vitality and constitutional
          structure/function information only. It is not intended to diagnose,
          treat, cure, or prevent any disease.
        </p>
        <p className="text-[12px] leading-relaxed text-stone">
          Partner access is opening soon. No vendor links are live on this page
          while affiliate approvals are under review.
        </p>
      </div>
    </section>
  );
}
