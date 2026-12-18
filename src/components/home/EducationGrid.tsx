import Image from "next/image";
import Link from "next/link";
import { formatDate, type Article } from "@/lib/content";
import { kindMeta } from "@/lib/site";

const lanes = [
  {
    href: "/education",
    kicker: "Lessons",
    title: "The inner map",
    image: "/images/cover-antahkarana.jpg",
    alt: "Four gold threads crossing on a dark manuscript page",
  },
  {
    href: "/videos",
    kicker: "Shorts",
    title: "Short posts",
    image: "/images/note-prana.jpg",
    alt: "A single gold filament of light aimed through a dark room",
  },
  {
    href: "/digests",
    kicker: "Digests",
    title: "Weekly pulse",
    image: "/images/cover-rta.jpg",
    alt: "A night sky reflected in a still well with one gold grain of light",
  },
  {
    href: "/ideas",
    kicker: "Ideas",
    title: "Deeper churn",
    image: "/images/cover-unity-essay.jpg",
    alt: "Two different wooden doors ajar onto the same dark lane",
  },
] as const;

function Tile({
  href,
  kicker,
  title,
  image,
  alt,
}: {
  href: string;
  kicker: string;
  title: string;
  image: string;
  alt: string;
}) {
  return (
    <Link href={href} className="group block">
      <article>
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 20vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
          />
        </div>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
          {kicker}
        </p>
        <h3 className="mt-1.5 font-display text-2xl leading-tight tracking-tight text-ivory transition-colors duration-500 group-hover:text-gold md:text-[1.7rem]">
          {title}
        </h3>
      </article>
    </Link>
  );
}

export function EducationGrid({ newest }: { newest: Article }) {
  const latestHref = `${kindMeta[newest.kind].href}/${newest.slug}`;

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="scroll-mt-28 border-t border-ivory/10 px-5 py-14 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-end justify-between gap-6" data-reveal>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
              Education
            </p>
            <h2
              id="education-title"
              className="mt-3 font-display text-4xl leading-[1.05] tracking-[-0.03em] text-ivory md:text-5xl"
            >
              The map
            </h2>
          </div>
          <Link
            href="/education"
            className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-gold"
          >
            All lessons
          </Link>
        </div>

        <div
          data-reveal
          className="mt-12 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-5"
        >
          <Tile
            href={latestHref}
            kicker={`Latest · ${formatDate(newest.date)}`}
            title={newest.title}
            image={newest.cover}
            alt={newest.alt}
          />
          {lanes.map((lane) => (
            <Tile key={lane.href} {...lane} />
          ))}
        </div>
      </div>
    </section>
  );
}
