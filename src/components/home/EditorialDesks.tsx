import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { FrontierThumb } from "@/components/content/FrontierThumb";
import { VedicTerm } from "@/components/VedicTerm";
import { formatDate } from "@/lib/content";
import type { FrontierCard } from "@/lib/frontier";
import type { NowNote, Spotlight } from "@/lib/now";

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
    <div className="flex min-h-0 min-w-0 flex-col lg:px-5 lg:first:pl-0 lg:last:pr-0">
      <div className="mb-3 flex items-baseline justify-between gap-3 border-b border-gold/35 pb-2">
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
      <div
        data-lenis-prevent
        className="now-feed min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain pr-1 max-h-[22rem] md:max-h-[min(34rem,58vh)]"
      >
        {children}
      </div>
    </div>
  );
}

function Tile({
  href,
  external,
  image,
  meta,
  title,
}: {
  href: string;
  external?: boolean;
  image: ReactNode;
  meta: string;
  title: string;
}) {
  const className = "group block";
  const body = (
    <article className="overflow-hidden rounded-[1.15rem] border border-ivory/10 bg-ink/55">
      <div className="desk-still relative aspect-[16/9] overflow-hidden">{image}</div>
      <div className="px-3.5 py-3">
        <p className="line-clamp-1 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
          {meta}
        </p>
        <h4 className="mt-1.5 line-clamp-2 font-display text-[1.05rem] leading-snug tracking-tight text-ivory transition-colors duration-500 group-hover:text-gold">
          {title}
        </h4>
      </div>
      {external ? (
        <ArrowUpRight
          size={14}
          weight="light"
          className="sr-only"
          aria-hidden="true"
        />
      ) : null}
    </article>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {body}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {body}
    </Link>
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

  return (
    <section
      id="desks"
      aria-labelledby="desks-title"
      className="scroll-mt-28 px-5 pb-6 pt-24 md:px-8 md:pt-28"
    >
      <div className="mx-auto w-full max-w-[1180px]">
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

        <div className="mt-6 grid items-stretch gap-8 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-ivory/10">
          {frontier.length > 0 ? (
            <Desk label="Yuga Signal" href="/education#yuga-signal">
              {frontier.map((card) => (
                <Tile
                  key={card.slug}
                  href={`/education/yuga-signal/${card.slug}`}
                  meta={`${card.source} · ${formatDate(card.date)}`}
                  title={card.title}
                  image={
                    <FrontierThumb
                      card={card}
                      aspect={16 / 9}
                      aspectClass="absolute inset-0 h-full w-full"
                    />
                  }
                />
              ))}
            </Desk>
          ) : null}

          {notes.length > 0 ? (
            <Desk label="Michigan Now" href="/now">
              {notes.map((note) => (
                <Tile
                  key={note.slug}
                  href={note.href ?? "/now"}
                  meta={`Michigan · ${formatDate(note.date)}`}
                  title={note.title}
                  image={
                    <Image
                      src={note.cover}
                      alt={note.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  }
                />
              ))}
            </Desk>
          ) : null}

          {spotlights.length > 0 ? (
            <Desk label="Sanatan Spotlight" href="/spotlight">
              {spotlights.map((item) => (
                <Tile
                  key={item.slug}
                  href={item.href}
                  external
                  meta={`${item.source} · ${formatDate(item.date)}`}
                  title={item.title}
                  image={
                    <Image
                      src={item.cover}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  }
                />
              ))}
            </Desk>
          ) : null}
        </div>

        <div className="mt-5 flex justify-center">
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
