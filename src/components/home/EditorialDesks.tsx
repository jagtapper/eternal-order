import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { FrontierThumb } from "@/components/content/FrontierThumb";
import { formatDate } from "@/lib/content";
import type { FrontierCard } from "@/lib/frontier";
import type { NowNote, Spotlight } from "@/lib/now";
import { VedicTerm } from "@/components/VedicTerm";

const ROWS = 2;

function Desk({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col lg:px-7 lg:first:pl-0 lg:last:pr-0">
      <div className="mb-5 flex items-baseline justify-between gap-3 border-b border-gold/35 pb-3">
        <h3 className="font-display text-[1.35rem] tracking-tight text-ivory">
          {label === "Yuga Signal" ? (
            <>
              <VedicTerm id="yuga">Yuga</VedicTerm> Signal
            </>
          ) : label === "Sanatan Spotlight" ? (
            <>
              <VedicTerm id="sanatan">Sanatan</VedicTerm> Spotlight
            </>
          ) : (
            label
          )}
        </h3>
        <Link
          href={href}
          className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-gold transition-colors duration-500 hover:text-ivory"
        >
          See all →
        </Link>
      </div>
      {children}
    </div>
  );
}

function Meta({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 line-clamp-1 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
      {children}
    </p>
  );
}

function LeadTitle({ children }: { children: ReactNode }) {
  return (
    <h4 className="mt-2 line-clamp-2 font-display text-[1.25rem] leading-[1.18] tracking-tight text-ivory transition-colors duration-500 group-hover:text-gold">
      {children}
    </h4>
  );
}

function Rows({
  items,
}: {
  items: { key: string; href: string; title: string; external?: boolean }[];
}) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-6 border-t border-ivory/10">
      {items.map((item) => {
        const className =
          "group flex items-start justify-between gap-3 border-b border-ivory/10 py-3";
        const body = (
          <>
            <span className="line-clamp-2 font-display text-[1.02rem] leading-snug tracking-tight text-ivory transition-colors duration-500 group-hover:text-gold">
              {item.title}
            </span>
            {item.external ? (
              <ArrowUpRight
                size={14}
                weight="light"
                className="mt-1 shrink-0 text-gold"
                aria-hidden="true"
              />
            ) : null}
          </>
        );
        return (
          <li key={item.key}>
            {item.external ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {body}
              </a>
            ) : (
              <Link href={item.href} className={className}>
                {body}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function EditorialDesks({
  notes,
  spotlights,
  frontier,
}: {
  notes: NowNote[];
  spotlights: Spotlight[];
  frontier: FrontierCard[];
}) {
  if (notes.length === 0 && spotlights.length === 0 && frontier.length === 0) {
    return null;
  }

  const [leadFrontier, ...frontierRest] = frontier;
  const [leadNote, ...noteRest] = notes;
  const [leadSpotlight, ...spotlightRest] = spotlights;

  return (
    <section
      id="desks"
      aria-labelledby="desks-title"
      className="flex min-h-[100dvh] scroll-mt-28 flex-col px-5 pb-5 pt-24 md:px-8 md:pt-28"
    >
      <div className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
            Dispatches
          </p>
          <h2
            id="desks-title"
            className="mt-2 font-display text-4xl leading-[1.05] tracking-[-0.03em] text-ivory md:text-5xl"
          >
            Latest dispatches
          </h2>
        </div>

        <div className="mt-8 grid flex-1 gap-10 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-ivory/10">
          {leadFrontier ? (
            <Desk label="Yuga Signal" href="/education#yuga-signal">
              <Link
                href={`/education/yuga-signal/${leadFrontier.slug}`}
                className="group block"
              >
                <FrontierThumb
                  card={leadFrontier}
                  aspect={1.6}
                  aspectClass="aspect-[16/9]"
                />
                <Meta>
                  {leadFrontier.source}
                  <span className="mx-2 text-ivory/30">·</span>
                  {formatDate(leadFrontier.date)}
                </Meta>
                <LeadTitle>{leadFrontier.title}</LeadTitle>
              </Link>
              <Rows
                items={frontierRest.slice(0, ROWS).map((card) => ({
                  key: card.slug,
                  href: `/education/yuga-signal/${card.slug}`,
                  title: card.title,
                }))}
              />
            </Desk>
          ) : null}

          {leadNote ? (
            <Desk label="Michigan Now" href="/now">
              <Link href={leadNote.href ?? "/now"} className="group block">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={leadNote.cover}
                    alt={leadNote.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <Meta>
                  Michigan
                  <span className="mx-2 text-ivory/30">·</span>
                  {formatDate(leadNote.date)}
                </Meta>
                <LeadTitle>{leadNote.title}</LeadTitle>
              </Link>
              <Rows
                items={noteRest.slice(0, ROWS).map((note) => ({
                  key: note.slug,
                  href: note.href ?? "/now",
                  title: note.title,
                }))}
              />
            </Desk>
          ) : null}

          {leadSpotlight ? (
            <Desk label="Sanatan Spotlight" href="/spotlight">
              <a
                href={leadSpotlight.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={leadSpotlight.cover}
                    alt={leadSpotlight.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <Meta>
                  {leadSpotlight.source}
                  <span className="mx-2 text-ivory/30">·</span>
                  {formatDate(leadSpotlight.date)}
                </Meta>
                <LeadTitle>{leadSpotlight.title}</LeadTitle>
              </a>
              <Rows
                items={spotlightRest.slice(0, ROWS).map((item) => ({
                  key: item.slug,
                  href: item.href,
                  title: item.title,
                  external: true,
                }))}
              />
            </Desk>
          ) : null}
        </div>

        <div className="mt-6 flex justify-center pb-2 pt-4">
          <a
            href="#enter-eternal-order"
            className="enter-order inline-flex items-center gap-3 rounded-full border border-gold/45 bg-ink/40 px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.16em] text-gold transition-colors duration-500 hover:border-gold hover:text-ivory"
          >
            Enter Eternal Order
            <span className="enter-order__arrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
