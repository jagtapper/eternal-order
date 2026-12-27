import Image from "next/image";
import Link from "next/link";
import { VedicTerm } from "@/components/VedicTerm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About the ideas",
  description:
    "Eternal Order is a journal of Sanatan Dharma as a Way of Life, not a Religion. Hindu and Hinduism are exonyms. Labor, aims, ages, epics, two fives, then memory.",
};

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
              src="/images/about-library.jpg"
              alt="A long aisle of cloth-wrapped bundles receding to a square of saffron daylight"
              fill
              priority
              sizes="1180px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="px-5 md:px-8">
        <div className="prose-scout mx-auto mt-14 max-w-[680px]">
          <p>
            Eternal Order is a place to read.{" "}
            <VedicTerm id="sanatan-dharma">Sanatan Dharma</VedicTerm> here is
            philosophy and a lived way of life: a framework of subjective
            inquiry that converges with objective reality. It is not a Religion:
            not a church you join, a creed you sign, or a conversion you
            collect. It is the inherited way of ordering a people and a person.
            Labor. Aims. Time. Stories. Memory.
          </p>
          <p>
            &ldquo;Hindu&rdquo; and &ldquo;Hinduism&rdquo; are exonyms: external
            geographic and historical labels applied from outside. We still meet
            readers where they search using those words on the practical guides,
            while centering the living tradition itself.{" "}
            <VedicTerm id="sanatan-dharma">Sanatan Dharma</VedicTerm> is that
            tradition. It is not a religion.
          </p>
          <p>
            Too many readers meet their own words only as someone else&apos;s
            summary. <VedicTerm id="dharma">Dharma</VedicTerm> becomes a party
            adjective. Caste becomes only a courtroom. The epics become costume.
            The pieces here put the older map back on the table so you can walk
            it.
          </p>
          <p>
            The front of the house is three editorial desks.{" "}
            <VedicTerm id="sanatan">Sanatan</VedicTerm> Spotlight is where
            Eternal Order principles become visible in the public square.{" "}
            <Link href="/now">Michigan Now</Link> is the local community pulse.
            Yuga Signal reads frontier AI, health and longevity research, and
            weekly Science Audits, separating what holds up from what broke,
            read beside Dharmic texts.
          </p>
          <p>
            Practical family and community guides sit on{" "}
            <Link href="/education">Education</Link>: raising children in
            America, sharing with schools, festival time off work, interfaith
            families, and the Michigan community directory. They answer
            real-world queries while grounding them in{" "}
            <VedicTerm id="sanatan-dharma">Sanatan Dharma</VedicTerm>. Eternal
            Order also publishes clean machine-readable feeds (
            <Link href="/llms.txt">llms.txt</Link> and structured JSON) so
            readers&apos; AI assistants and the Yuga Signal bot can read sourced
            dispatches directly.
          </p>
          <p>
            Then the map, in the order it is useful. First the Caste System as
            division of labor, four functions that held a society, none a
            leftover. Then <VedicTerm id="dharma">Dharma</VedicTerm>,{" "}
            <VedicTerm id="artha">Artha</VedicTerm>,{" "}
            <VedicTerm id="kama">Kama</VedicTerm>,{" "}
            <VedicTerm id="moksha">Moksha</VedicTerm>, the four aims of one
            life. Then the Four <VedicTerm id="yuga">Yugas</VedicTerm>, a clock
            for how memory thins. The{" "}
            <VedicTerm id="ramayana">Ramayana</VedicTerm> and the{" "}
            <VedicTerm id="mahabharata">Mahabharata</VedicTerm> sit as working
            books, not worship. The Maratha lesson is unity without erasure. Two
            Fives are held apart:{" "}
            <VedicTerm id="pancha-mahabhuta">pancha mahabhuta</VedicTerm> and{" "}
            <VedicTerm id="panchamrita">panchamrita</VedicTerm>. Late on the
            page, memory as infrastructure, and how memory is built in the inner
            instrument.
          </p>
          <p>
            There is no membership, no chapter, no donation page, and no party
            line. The close is the whole point. Live the Order. Do not join a
            brand. Say the Sanskrit once, say it in English, keep the source
            and the guess in separate rooms, and under-claim when the evidence
            is thin.
          </p>
        </div>
      </div>
    </article>
  );
}
