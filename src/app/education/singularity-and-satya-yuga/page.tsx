import Image from "next/image";
import Link from "next/link";
import { ArticleFrame } from "@/components/content/ArticleFrame";
import { VedicTerm } from "@/components/VedicTerm";
import {
  singularityEssay,
  singularityEssayTitleTag,
} from "@/data/singularityEssay";
import { ogImageSize } from "@/lib/ogCard";
import type { Metadata } from "next";

const ogImage = {
  url: "/education/singularity-and-satya-yuga/opengraph-image",
  width: ogImageSize.width,
  height: ogImageSize.height,
};

export const metadata: Metadata = {
  title: { absolute: singularityEssayTitleTag },
  description: singularityEssay.description,
  openGraph: {
    title: singularityEssay.title,
    description: singularityEssay.description,
    type: "article",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: singularityEssay.title,
    description: singularityEssay.description,
    images: [ogImage.url],
  },
};

const practices = [
  "sleep",
  "rhythm",
  "movement",
  "clean inputs",
  "daily practice",
] as const;

function EssayStill({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="media-frame !mt-8">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 680px"
          className="object-cover"
        />
      </div>
    </figure>
  );
}

export default function SingularityEssayPage() {
  return (
    <ArticleFrame article={singularityEssay} plainTitle>
      <h2>Two maps of the same horizon</h2>
      <p>
        Futurists describe a coming Singularity, the point where machine
        intelligence compounds faster than we can forecast. Ray Kurzweil puts it
        around 2045. One idea that comes with it is Longevity Escape Velocity:
        the point where research adds more than a year of healthy life for every
        year that passes.
      </p>
      <p>
        Sanatan Dharma describes time in{" "}
        <VedicTerm id="yuga">Yugas</VedicTerm>, great cycles of consciousness.{" "}
        <VedicTerm id="satya-yuga">Satya Yuga</VedicTerm> is the age when order (
        <VedicTerm id="dharma">Dharma</VedicTerm>) stands on all four legs. Most
        Puranic readings place us deep in{" "}
        <VedicTerm id="kali-yuga">Kali Yuga</VedicTerm>. In{" "}
        <em>The Holy Science</em> (1894), Sri Yukteswar proposed a shorter cycle
        in which humanity is already climbing.
      </p>
      <EssayStill
        src="/images/protocol/cards/selector-transition-reset.webp"
        alt="AI illustration: a smooth dark stone resting in still water at the turn of the day"
      />

      <h2>Why we hold them side by side</h2>
      <blockquote>We aren&apos;t predicting either one.</blockquote>
      <p>
        Neither is a date we can promise you, and no product on this site gets
        you there. We hold them side by side because they ask the same question:
        what does a person become when the limits of knowledge and lifespan
        start to move?
      </p>
      <p>
        The <VedicTerm id="rishi">Rishis</VedicTerm> answered from the inside.
        Clarity, discipline and steady attention come before power. A mind that
        can&apos;t hold itself steady won&apos;t use more time or more
        intelligence well. That&apos;s where subjective inquiry and objective
        reality meet.
      </p>
      <EssayStill
        src="/images/mind-citta.webp"
        alt="AI illustration: gold dust settling in layered sediment in a dark stone basin"
      />
      <blockquote>
        The lab can extend the vessel, but only practice decides what lives in
        it.
      </blockquote>

      <h2>What that means in practice</h2>
      <EssayStill
        src="/home/vessel-cue-still.webp"
        alt="AI illustration: a hammered copper vessel beside a lit oil lamp, water, and fresh leaves"
      />
      <p>
        Strengthen the vessel now: sleep, rhythm, movement, clean inputs and a
        daily practice that steadies the mind.
      </p>
      <ul className="!mt-5 flex list-none flex-wrap gap-2 !pl-0">
        {practices.map((practice) => (
          <li
            key={practice}
            className="rounded-full border border-gold/35 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-gold"
          >
            {practice}
          </li>
        ))}
      </ul>
      <p>
        If the horizon arrives, you meet it whole. If it takes longer than the
        forecasts say, you&apos;ve still lived well. That&apos;s why{" "}
        <VedicTerm id="sharira-sadhana">Sharira-Sadhana</VedicTerm> starts with
        the body you have today.
      </p>
      <p>
        <VedicTerm id="yuga">Yuga</VedicTerm> Signal tracks real frontier
        science and pairs each verified advance with a Vedic parallel.
        They&apos;re parallels to think with, not a prophecy.
      </p>
      <p>
        <Link href="/protocol">Sharira-Sadhana</Link>
        <span className="mx-2 text-ivory/30">/</span>
        <Link href="/education#yuga-signal">Yuga Signal</Link>
      </p>
    </ArticleFrame>
  );
}
