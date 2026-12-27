import Image from "next/image";
import Link from "next/link";
import { VedicTerm } from "@/components/VedicTerm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About the ideas",
  description:
    "Eternal Order is a journal of Sanatan Dharma as a Way of Life, not a Religion. Hindu and Hinduism are exonyms. Labor, aims, ages, epics, two fives, then memory.",
};

const pillars = ["Labor", "Aims", "Time", "Stories", "Memory"] as const;

const desks = [
  {
    href: "/spotlight",
    kicker: "Desk",
    title: "Sanatan Spotlight",
    body: "Where Eternal Order principles become visible in the public square.",
  },
  {
    href: "/now",
    kicker: "Desk",
    title: "Michigan Now",
    body: "Local community pulse.",
  },
  {
    href: "/education",
    kicker: "Desk",
    title: "Yuga Signal",
    body: "Frontier AI, health and longevity research, and weekly Science Audits separating what holds up from what broke, read beside Dharmic texts.",
  },
] as const;

export default function AboutPage() {
  return (
    <article className="pb-28 pt-28 md:pt-32">
      <div className="px-5 md:px-8">
        <div className="mx-auto max-w-[720px]">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
            Eternal Order
            <span className="mx-2 text-ivory/30">|</span>
            <VedicTerm id="sanatan-dharma">Sanatan Dharma</VedicTerm>
          </p>
          <h1 className="mt-4 font-display text-5xl leading-[1.05] tracking-[-0.035em] text-ivory md:text-7xl">
            A philosophy you walk
          </h1>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-[1180px] px-5 md:px-8">
        <div className="media-frame">
          <div className="relative aspect-[16/8] overflow-hidden">
            <Image
              src="/images/about-colonnade.jpg"
              alt="Carved Indian sandstone colonnade with warm dawn light cutting diagonally across a worn stone walkway"
              fill
              priority
              sizes="1180px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="px-5 md:px-8">
        <div className="mx-auto mt-14 max-w-[1180px]">
          <div className="max-w-[760px]">
            <p className="font-display text-[1.65rem] leading-[1.28] tracking-[-0.03em] text-ivory md:text-[2.05rem]">
              Eternal Order is a place to read.
            </p>
            <p className="mt-5 font-display text-[1.65rem] leading-[1.28] tracking-[-0.03em] text-ivory md:text-[2.05rem]">
              <VedicTerm id="sanatan-dharma">Sanatan Dharma</VedicTerm> here is
              philosophy and a lived way of life:{" "}
              <em className="italic">
                subjective inquiry that converges with objective reality, not a
                religion, church, or creed.
              </em>
            </p>
            <ul className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[12px] uppercase tracking-[0.18em] text-gold">
              {pillars.map((pillar, index) => (
                <li key={pillar} className="flex items-center gap-3">
                  {index > 0 ? (
                    <span className="text-ivory/25" aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>

          <section className="mt-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
              A note on words
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-[-0.03em] text-ivory md:text-4xl">
              Hinduism vs. Sanatan Dharma
            </h2>
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              <article className="rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-7 md:py-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
                  Exonym
                </p>
                <h3 className="mt-3 font-display text-2xl tracking-tight text-ivory">
                  &ldquo;Hindu&rdquo; &amp; &ldquo;Hinduism&rdquo;
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                  External geographic and historical labels applied from
                  outside. Kept on practical guides to meet readers where they
                  search, while centering the living tradition itself.
                </p>
              </article>
              <article className="rounded-[1.5rem] border border-gold/40 bg-surface px-5 py-6 md:px-7 md:py-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                  Living tradition
                </p>
                <h3 className="mt-3 font-display text-2xl tracking-tight text-ivory">
                  <VedicTerm id="sanatan-dharma">Sanatan Dharma</VedicTerm>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                  Philosophy and lived order. Subjective inquiry converging
                  with objective reality. Never a religion.
                </p>
              </article>
            </div>
            <p className="mt-6 max-w-[760px] text-[1.05rem] leading-relaxed text-ivory-dim">
              Too many readers meet their own words only as someone else&apos;s
              summary. <VedicTerm id="dharma">Dharma</VedicTerm> becomes a party
              adjective; the epics become costume. The pieces here put the
              older map back on the table so you can walk it.
            </p>
          </section>

          <section className="mt-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
              The front of the house
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-[-0.03em] text-ivory md:text-4xl">
              What lives here
            </h2>
            <ul className="mt-7 grid gap-4 md:grid-cols-3">
              {desks.map((desk) => (
                <li
                  key={desk.href}
                  className="rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-6"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                    {desk.kicker}
                  </p>
                  <h3 className="mt-3 font-display text-2xl tracking-tight text-ivory">
                    {desk.title === "Sanatan Spotlight" ? (
                      <>
                        <VedicTerm id="sanatan">Sanatan</VedicTerm> Spotlight
                      </>
                    ) : (
                      desk.title
                    )}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                    {desk.body}
                  </p>
                  <Link
                    href={desk.href}
                    className="mt-5 inline-flex text-[14px] text-gold transition-colors duration-500 hover:text-ivory"
                  >
                    Open {desk.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16 grid gap-4 md:grid-cols-2">
            <article className="rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-7 md:py-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                Practical guides
              </p>
              <h2 className="mt-3 font-display text-2xl tracking-tight text-ivory md:text-3xl">
                <Link href="/education" className="hover:text-gold">
                  Education
                </Link>
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                Raising children in America, sharing with schools, festival
                time off work, interfaith families, and the Michigan community
                directory, grounded in{" "}
                <VedicTerm id="sanatan-dharma">Sanatan Dharma</VedicTerm>.
              </p>
            </article>
            <article className="rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-7 md:py-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                Machine-readable feeds
              </p>
              <h2 className="mt-3 font-display text-2xl tracking-tight text-ivory md:text-3xl">
                <Link href="/llms.txt" className="hover:text-gold">
                  llms.txt
                </Link>
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                Clean llms.txt and structured JSON so readers&apos; AI
                assistants and the Yuga Signal bot can read sourced dispatches
                directly.
              </p>
            </article>
          </section>

          <section className="mt-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
              The map
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-[-0.03em] text-ivory md:text-4xl">
              In the order it is useful
            </h2>
            <ol className="mt-7 grid gap-4 md:grid-cols-2">
              <li className="rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                  01
                </p>
                <h3 className="mt-3 font-display text-2xl tracking-tight text-ivory">
                  Division of Labor
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                  The Caste System read as four functions that held a society,
                  none a leftover.
                </p>
              </li>
              <li className="rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                  02
                </p>
                <h3 className="mt-3 font-display text-2xl tracking-tight text-ivory">
                  The Four Aims
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                  <VedicTerm id="dharma">Dharma</VedicTerm>,{" "}
                  <VedicTerm id="artha">Artha</VedicTerm>,{" "}
                  <VedicTerm id="kama">Kama</VedicTerm>,{" "}
                  <VedicTerm id="moksha">Moksha</VedicTerm>: the four aims of
                  one life.
                </p>
              </li>
              <li className="rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                  03
                </p>
                <h3 className="mt-3 font-display text-2xl tracking-tight text-ivory">
                  The Four <VedicTerm id="yuga">Yugas</VedicTerm>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                  A clock for how memory thins.
                </p>
              </li>
              <li className="rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                  04
                </p>
                <h3 className="mt-3 font-display text-2xl tracking-tight text-ivory">
                  Working Books, Not Worship
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                  The <VedicTerm id="ramayana">Ramayana</VedicTerm> and{" "}
                  <VedicTerm id="mahabharata">Mahabharata</VedicTerm> read as
                  live manuals.
                </p>
              </li>
              <li className="rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                  05
                </p>
                <h3 className="mt-3 font-display text-2xl tracking-tight text-ivory">
                  Unity &amp; Two Fives
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                  The Maratha lesson of unity without erasure;{" "}
                  <VedicTerm id="pancha-mahabhuta">pancha mahabhuta</VedicTerm>{" "}
                  and <VedicTerm id="panchamrita">panchamrita</VedicTerm> held
                  apart.
                </p>
              </li>
              <li className="rounded-[1.5rem] border border-ivory/10 bg-surface px-5 py-6 md:px-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                  06
                </p>
                <h3 className="mt-3 font-display text-2xl tracking-tight text-ivory">
                  Memory as Infrastructure
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                  How memory is built and kept in the inner instrument.
                </p>
              </li>
            </ol>
          </section>

          <section className="mt-16 rounded-[1.75rem] border border-gold/30 bg-surface px-5 py-8 md:px-10 md:py-10">
            <h2 className="font-display text-3xl tracking-[-0.03em] text-ivory md:text-4xl">
              Live the Order. Do not join a brand.
            </h2>
            <p className="mt-4 max-w-[720px] text-[1.05rem] leading-relaxed text-ivory-dim">
              There is no membership, no chapter, no donation page, and no
              party line. Say the Sanskrit once, say it in English, keep the
              source and the guess in separate rooms, and under-claim when the
              evidence is thin.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
