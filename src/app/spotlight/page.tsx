import Image from "next/image";
import { formatDate } from "@/lib/content";
import { getSpotlights } from "@/lib/now";
import { VedicText } from "@/components/VedicTerm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sanatan Spotlight",
  description:
    "The Sanatan Spotlight desk: conversations and reports from the wider world, each one named to its source.",
};

export default function SpotlightPage() {
  const items = getSpotlights();

  return (
    <div className="px-5 pb-24 pt-32 md:px-8 md:pt-36">
      <div className="mx-auto max-w-[1180px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
          Desk
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl leading-[1.05] tracking-[-0.035em] text-ivory md:text-7xl">
          <VedicText text="Sanatan Spotlight" />
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory-dim">
          The wider desk. Each note leaves the site and names where it came from.
        </p>

        {items.length === 0 ? (
          <p className="mt-16 text-ivory-dim">Nothing filed here yet.</p>
        ) : (
          <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {items.map((item) => (
              <li key={item.slug}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={item.cover}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                    {item.source}
                    <span className="mx-2 text-ivory/30">·</span>
                    {formatDate(item.date)}
                  </p>
                  <h2 className="mt-2 font-display text-2xl leading-tight tracking-tight text-ivory transition-colors duration-500 group-hover:text-gold">
                    <VedicText text={item.title} />
                  </h2>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
