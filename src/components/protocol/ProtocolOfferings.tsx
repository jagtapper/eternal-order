import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import {
  buildTrackedUrl,
  commerceLinks,
  partnerAccessPaused,
  partners,
} from "@/config/commerceLinks";
import { ProtocolCommerceLink } from "@/components/protocol/ProtocolCommerceLink";
import { ProtocolRasayanaBand } from "@/components/protocol/ProtocolRasayanaBand";
import { Reveal } from "@/components/protocol/Reveal";
import { VedicText } from "@/components/VedicTerm";
import {
  DSHEA_DISCLAIMER,
  FTC_AFFILIATE_DISCLOSURE,
  FULLSCRIPT_DISPENSARY_NOTE,
  TESTING_LIMITATION_NOTE,
} from "@/data/protocolDisclosures";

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

export function ProtocolOfferings() {
  const simulatorHref = tracked(commerceLinks.simulator, "vessel", "simulator");

  return (
    <>
      <ProtocolRasayanaBand
        partners={{
          fullscript: partners.fullscript,
          banyan: partners.banyan,
          srisri: partners.srisri,
          paavani: partners.paavani,
        }}
      />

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
        <div className="space-y-2">
          <p className="text-[12px] leading-relaxed text-stone">
            {FULLSCRIPT_DISPENSARY_NOTE}
          </p>
          <p className="text-[12px] leading-relaxed text-stone">
            {partnerAccessPaused
              ? "Partner access is opening soon. No vendor links are live on this page while affiliate approvals are under review."
              : FTC_AFFILIATE_DISCLOSURE}
          </p>
          <p className="text-[12px] leading-relaxed text-stone">
            {TESTING_LIMITATION_NOTE}
          </p>
        </div>
      </div>
    </section>
  );
}
