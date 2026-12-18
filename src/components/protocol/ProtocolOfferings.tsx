import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { buildTrackedUrl, commerceLinks } from "@/config/commerceLinks";

function TrackedAction({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-3 rounded-full bg-gold px-5 py-2.5 text-[13px] tracking-[0.04em] text-ink transition-colors duration-500 hover:bg-[#e4a05a]"
    >
      <span>{children}</span>
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/10">
        <ArrowUpRight
          size={14}
          weight="light"
          className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-px"
        />
      </span>
    </a>
  );
}

function Pending({ children }: { children: string }) {
  return (
    <p className="inline-flex items-center rounded-full border border-ivory/12 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
      {children}
    </p>
  );
}

function tracked(url: string | null, protocolId: string, lens: string) {
  if (!url) return "";
  return buildTrackedUrl(url, protocolId, lens);
}

function YantraMark() {
  return (
    <svg viewBox="0 0 120 120" className="h-16 w-16 text-gold" aria-hidden="true" fill="none">
      <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
      <circle cx="60" cy="60" r="36" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <path d="M60 18 L96 86 H24 Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M60 102 L24 34 H96 Z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="60" cy="60" r="3.5" fill="currentColor" />
    </svg>
  );
}

function WheelMark() {
  return (
    <svg viewBox="0 0 120 120" className="h-16 w-16 text-gold" aria-hidden="true" fill="none">
      <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="60" cy="60" r="36" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <circle cx="60" cy="60" r="16" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <path d="M60 10 V28 M60 92 V110 M10 60 H28 M92 60 H110" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="60" cy="60" r="3.5" fill="currentColor" />
    </svg>
  );
}

export function ProtocolOfferings() {
  const codexHref = tracked(commerceLinks.codex, "satya-baseline", "codex");
  const yantraHref = tracked(commerceLinks.sriYantra, "vessel", "sriyantra");
  const wheelHref = tracked(commerceLinks.yugaWheel, "vessel", "yugawheel");
  const simulatorHref = tracked(commerceLinks.simulator, "vessel", "simulator");

  return (
    <>
      <section id="codex" className="mt-20 scroll-mt-28" aria-labelledby="codex-heading">
        <div className="rounded-[1.75rem] border border-ivory/10 bg-surface px-6 py-8 md:px-10 md:py-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
            Featured release
          </p>
          <div className="mt-4 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h2
                id="codex-heading"
                className="font-display text-3xl leading-[1.12] tracking-[-0.03em] text-ivory md:text-5xl"
              >
                Satya Longevity &amp; Circadian Codex
              </h2>
              <p className="mt-3 font-display text-xl text-ivory-dim md:text-2xl">
                + Lossless Acoustic Suite
              </p>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ivory-dim">
                A PDF of the protocol, with three lossless tracks at 48 kHz / 16-bit WAV,
                for the hours of practice.
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <p className="font-display text-5xl tracking-[-0.04em] text-ivory">$27</p>
              <div className="mt-5 md:flex md:justify-end">
                {codexHref ? (
                  <TrackedAction href={codexHref}>Receive the Codex</TrackedAction>
                ) : (
                  <Pending>Launching Soon</Pending>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="artifacts"
        className="mt-16 scroll-mt-28"
        aria-labelledby="artifacts-heading"
      >
        <h2
          id="artifacts-heading"
          className="font-display text-3xl tracking-[-0.03em] text-ivory md:text-4xl"
        >
          Sacred Geometry Artifacts
        </h2>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory-dim">
          Brushed aluminum plates. Cosmological diagrams for a steady gaze.
          Geometry only.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="rounded-[1.75rem] border border-ivory/10 bg-surface px-6 py-7">
            <YantraMark />
            <h3 className="mt-6 font-display text-2xl tracking-tight text-ivory md:text-3xl">
              Sri Yantra
            </h3>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
              3mm Brushed Aluminum
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory-dim">
              Interlocking triangles and a bindu. A diagram to rest the eyes on.
            </p>
            <div className="mt-6">
              {yantraHref ? (
                <TrackedAction href={yantraHref}>View the Sri Yantra</TrackedAction>
              ) : (
                <Pending>Coming Soon</Pending>
              )}
            </div>
          </article>

          <article className="rounded-[1.75rem] border border-ivory/10 bg-surface px-6 py-7">
            <WheelMark />
            <h3 className="mt-6 font-display text-2xl tracking-tight text-ivory md:text-3xl">
              Maha-Yuga Wheel for Trataka
            </h3>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
              3mm Brushed Aluminum
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory-dim">
              Four ages on one circle. A plate for trataka: a steady gaze, a
              single point, no strain.
            </p>
            <div className="mt-6">
              {wheelHref ? (
                <TrackedAction href={wheelHref}>View the Yuga Wheel</TrackedAction>
              ) : (
                <Pending>Coming Soon</Pending>
              )}
            </div>
          </article>
        </div>
      </section>

      <section
        id="simulator"
        className="mt-16 scroll-mt-28"
        aria-labelledby="simulator-heading"
      >
        <div className="rounded-[1.75rem] border border-gold/25 bg-ink/40 px-6 py-8 md:px-10 md:py-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                Yuga cycle
              </p>
              <h2
                id="simulator-heading"
                className="mt-3 font-display text-3xl leading-[1.12] tracking-[-0.03em] text-ivory md:text-4xl"
              >
                Yuga Cycle Simulator
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ivory-dim">
                An interactive reading of where a day sits in the cycle. Satya,
                Treta, Dvapara, Kali. The same clock the protocol is written against.
              </p>
            </div>
            <div className="shrink-0">
              {simulatorHref ? (
                <TrackedAction href={simulatorHref}>Open the simulator</TrackedAction>
              ) : (
                <Pending>Interactive Simulator Opening Soon</Pending>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function ProtocolDisclosures() {
  return (
    <section
      aria-labelledby="protocol-disclosures"
      className="mt-20 border-t border-ivory/10 pt-10"
    >
      <h2
        id="protocol-disclosures"
        className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone"
      >
        Disclosures
      </h2>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <p className="text-[13px] leading-relaxed text-stone">
          <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-dim">
            Educational notice
          </span>
          These statements have not been evaluated by the Food and Drug
          Administration. This page shares educational vitality and constitutional
          structure/function information only. It is not intended to diagnose,
          treat, cure, or prevent any disease.
        </p>
        <p className="text-[13px] leading-relaxed text-stone">
          <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-dim">
            Affiliate disclosure
          </span>
          Eternal Order may earn a commission from qualifying purchases made
          through partner links, at no additional cost to visitors.
        </p>
      </div>
    </section>
  );
}
