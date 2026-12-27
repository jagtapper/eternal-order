import Link from "next/link";
import { familyGuides } from "@/data/familyGuides";
import { VedicText } from "@/components/VedicTerm";

export function RelatedGuides({ current }: { current: string }) {
  const others = familyGuides.filter((guide) => guide.href !== current);

  return (
    <aside className="mt-16 border-t border-ivory/8 pt-10">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
        Related guides
      </p>
      <ul className="mt-5 grid gap-4 md:grid-cols-2">
        {others.map((guide) => (
          <li key={guide.href}>
            <Link
              href={guide.href}
              className="block rounded-[1.25rem] border border-ivory/10 bg-surface px-5 py-5 transition-colors duration-500 hover:border-gold/40"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                {guide.kicker}
              </p>
              <p className="mt-2 font-display text-2xl tracking-tight text-ivory">
                <VedicText text={guide.title} />
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ivory-dim">
                <VedicText text={guide.description} />
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function FamilyGuideCards() {
  return (
    <section className="mt-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
        Family guides
      </p>
      <h2 className="mt-3 max-w-2xl font-display text-3xl tracking-[-0.03em] text-ivory md:text-4xl">
        Practical pages for US households
      </h2>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory-dim">
        Home practice, school notes, workplace letters, interfaith calendars, and
        the Michigan community map. Search titles keep Hindu and Hinduism.
        The pages themselves center Sanatan Dharma.
      </p>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {familyGuides.map((guide) => (
          <li key={guide.href}>
            <Link
              href={guide.href}
              className="block h-full rounded-[1.25rem] border border-ivory/10 bg-surface px-5 py-5 transition-colors duration-500 hover:border-gold/40"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                {guide.kicker}
              </p>
              <p className="mt-2 font-display text-2xl tracking-tight text-ivory">
                <VedicText text={guide.title} />
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ivory-dim">
                <VedicText text={guide.description} />
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
