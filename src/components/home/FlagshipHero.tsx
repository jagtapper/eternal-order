import { HeroMedia } from "@/components/home/HeroMedia";
import { VedicTerm } from "@/components/VedicTerm";

const pills = [
  { href: "#desks", label: "Latest dispatches" },
  { href: "#ideas", label: "Explore the ideas" },
] as const;

export function FlagshipHero() {
  return (
    <section
      id="enter-eternal-order"
      className="relative h-[88dvh] min-h-[32rem] scroll-mt-0 overflow-hidden bg-ink"
    >
      <HeroMedia />

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink via-ink/72 to-ink/10 md:hidden"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/55 to-transparent md:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex h-full max-w-[1180px] flex-col px-5 pb-12 pt-28 md:justify-center md:px-8 md:pb-16 md:pt-24">
        <div className="max-w-xl">
          <p
            data-hero-item
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold"
          >
            Eternal Order · <VedicTerm id="sanatan-dharma">Sanatan Dharma</VedicTerm>
          </p>
          <h1
            data-hero-item
            className="mt-4 max-w-[12em] font-display text-[2.35rem] leading-[1.06] tracking-[-0.035em] text-ivory sm:text-5xl lg:text-[3.65rem]"
          >
            A Way of Life, not a Religion.
          </h1>
          <p
            data-hero-item
            className="mt-5 max-w-md text-[15px] leading-relaxed text-ivory-dim md:text-lg"
          >
            Four faculties of mind. Four <VedicTerm id="yuga">Yugas</VedicTerm>. Four aims.
          </p>
          <nav
            data-hero-item
            aria-label="On this page"
            className="mt-8 flex flex-wrap gap-3"
          >
            {pills.map((pill) => (
              <a
                key={pill.href}
                href={pill.href}
                className="rounded-full border border-ivory/18 bg-ink/35 px-4 py-2 text-[13px] tracking-[0.02em] text-ivory/90 backdrop-blur-sm transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-gold/50 hover:text-ivory"
              >
                {pill.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
