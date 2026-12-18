import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { EssayDrawer } from "@/components/home/EssayDrawer";
import type { Article } from "@/lib/content";
import {
  antahkarana,
  kindMeta,
  mahabhuta,
  panchamrita,
  purusharthas,
  varnas,
  yugas,
} from "@/lib/site";

function Filed({ href, children }: { href: string; children: ReactNode }) {
  return (
    <p>
      <Link href={href}>{children}</Link>
    </p>
  );
}

function Series({
  items,
}: {
  items: {
    key: string;
    sanskrit?: string;
    title: string;
    kicker?: string;
    body: string;
  }[];
}) {
  return (
    <div className="not-prose mt-8 space-y-7 border-t border-ivory/10 pt-6">
      {items.map((item) => (
        <div key={item.key}>
          {item.sanskrit ? (
            <p className="font-deva text-lg text-gold">{item.sanskrit}</p>
          ) : null}
          <h3 className="font-display text-2xl tracking-tight text-ivory">
            {item.title}
          </h3>
          {item.kicker ? (
            <p className="mt-1 text-ivory-dim">{item.kicker}</p>
          ) : null}
          <p className="mt-2 text-[15px] leading-relaxed text-stone">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

const essays: {
  title: string;
  thesis: string;
  image: string;
  alt: string;
  body: ReactNode;
}[] = [
  {
    title: "How the Caste System held a Society",
    thesis: "Division of labor held the society: four functions, none a leftover.",
    image: "/images/varna-brahmana.jpg",
    alt: "A study desk of palm-leaf manuscripts and a saffron lamp",
    body: (
      <>
        <p>
          The working idea was division of labor: knowledge, protection,
          production, and craft, each necessary, none a leftover. Standing was
          supposed to be able to move with skill and conduct. The later freeze
          is what made the map look like a cage.
        </p>
        <p>
          The <em>Purusha Sukta</em> also pictures the four as limbs of one
          cosmic body. That image is traditional. It is a picture of
          integration, not a biology lesson.
        </p>
        <Series
          items={varnas.map((item) => ({
            key: item.slug,
            sanskrit: item.sanskrit,
            title: item.title,
            kicker: item.kicker,
            body: item.body,
          }))}
        />
        <Filed href="/education/four-varnas">
          Division of labor, not a ranking
        </Filed>
      </>
    ),
  },
  {
    title: "Dharma, Artha, Kama, Moksha",
    thesis: "Four aims of a life, walked as philosophy.",
    image: "/images/dharma-svadharma.jpg",
    alt: "A solitary oil lamp burning in a carved stone alcove",
    body: (
      <>
        <p>
          The four aims of a human life. This is philosophy as a way of
          walking, not a religion you sign. If these are foggy, most arguments
          about who Hindus are will keep missing.
        </p>
        <Series
          items={purusharthas.map((item) => ({
            key: item.slug,
            sanskrit: item.sanskrit,
            title: item.title,
            kicker: item.kicker,
            body: item.body,
          }))}
        />
        <Filed href="/education/dharma-artha-kama-moksha">
          Read the four aims
        </Filed>
      </>
    ),
  },
  {
    title: "Four Yugas",
    thesis: "A Puranic clock for how dharma, and a people’s memory, thins.",
    image: "/images/yuga-satya.jpg",
    alt: "Four gold lamp flames burning evenly in a dark stone courtyard",
    body: (
      <>
        <p>
          Satya, Treta, Dvapara, Kali. A Puranic clock for how dharma, and with
          it a people&apos;s memory, thins across ages. Not a scientific
          calendar. A way of saying: forgetting is not new, and remembering is
          the work of the thin age.
        </p>
        <Series
          items={yugas.map((item) => ({
            key: item.slug,
            sanskrit: item.sanskrit,
            title: item.title,
            kicker: `${item.kicker} · ${item.also}`,
            body: item.body,
          }))}
        />
        <Filed href="/education/four-yugas">Read the four ages</Filed>
      </>
    ),
  },
  {
    title: "Ramayana and Mahabharata",
    thesis: "A vow kept in exile, and dharma after every clean option is gone.",
    image: "/images/epics-rivers.jpg",
    alt: "Two riverbanks at dusk joined by a thin filament of saffron light",
    body: (
      <>
        <p>
          One is about keeping a vow when you have been sent away from the
          house. The other is about dharma after every clean option is gone.
          Working books for a way of life, not scripture to join.
        </p>
        <Filed href="/education/ramayana-and-mahabharata">
          Read the pairing
        </Filed>
      </>
    ),
  },
  {
    title: "The Maratha lesson",
    thesis: "A shared memory of duty can let a people act as a people.",
    image: "/images/unity-fort.jpg",
    alt: "A Deccan mountain fortress at dawn, saffron rim light on dark stone",
    body: (
      <>
        <blockquote>
          Village, jati, language, and court were all real. They were also how
          a people was kept from acting as a people.
        </blockquote>
        <p>
          Shivaji&apos;s swarajya was less a throne than a proof: Hindus could
          govern themselves by a shared memory of duty, instead of waiting for
          a distant court to remember them.
        </p>
        <Filed href="/education/the-maratha-lesson">Read the lesson</Filed>
      </>
    ),
  },
  {
    title: "Two Fives, held apart",
    thesis: "Five elements and five nectars rhyme. They are not the same list.",
    image: "/images/element-fire.jpg",
    alt: "A single small flame rising from dark charcoal",
    body: (
      <>
        <p>
          <em>Pancha mahabhuta</em> is the cosmology: how a world holds.{" "}
          <em>Panchamrita</em> is the kitchen practice: five nectars mixed into
          one taste. They rhyme. They are not the same list.
        </p>
        <h3>Pancha mahabhuta</h3>
        <p>
          The five great elements, subtle to gross: space, air, fire, water,
          earth. Shown here earth to space so the row can sit over the nectars.
        </p>
        <Series
          items={mahabhuta.map((item) => ({
            key: item.slug,
            sanskrit: item.sanskrit,
            title: item.title,
            kicker: item.role,
            body: item.body,
          }))}
        />
        <h3>Panchamrita</h3>
        <p>
          Five nectars. A household rhyme lines them under the elements. That
          pairing is pedagogy, not a verse.
        </p>
        <Series
          items={panchamrita.map((item) => ({
            key: item.slug,
            sanskrit: item.sanskrit,
            title: item.title,
            kicker: `Under ${item.pairsWith}`,
            body: item.body,
          }))}
        />
        <Filed href="/education/pancha-mahabhuta-and-panchamrita">
          Read both maps
        </Filed>
      </>
    ),
  },
];

export function IdeasIndex({ featured }: { featured?: Article }) {
  const cards = [...essays];

  if (featured) {
    const href = `${kindMeta[featured.kind].href}/${featured.slug}`;
    cards.push({
      title: featured.title,
      thesis:
        "A people stays standing by the stories it can still recite.",
      image: featured.cover,
      alt: featured.alt,
      body: (
        <>
          <p>{featured.description}</p>
          <Filed href={href}>Open the short</Filed>
        </>
      ),
    });
  }

  cards.push({
    title: "How Memory is Built",
    thesis: "Four functions of the inner instrument: store, mover, judge, I-maker.",
    image: "/images/mind-citta.jpg",
    alt: "Gold dust settling in layered sediment in a dark stone basin",
    body: (
      <>
        <p>
          Vedanta and yoga do not split memory into four kinds. They name four
          functions of the inner instrument, the <em>antahkarana</em>.{" "}
          <em>Citta</em> is the store. <em>Manas</em> moves. <em>Buddhi</em>{" "}
          decides. <em>Ahamkara</em> says I. Ahankar is the same word in a
          shorter spelling.
        </p>
        <Series
          items={antahkarana.map((item) => ({
            key: item.slug,
            sanskrit: item.sanskrit,
            title: item.title,
            kicker: item.kicker,
            body: item.body,
          }))}
        />
        <Filed href="/education/citta-manas-buddhi-ahamkara">
          Read the inner instrument
        </Filed>
      </>
    ),
  });

  return (
    <section
      id="ideas"
      aria-labelledby="ideas-title"
      className="scroll-mt-28 border-t border-ivory/10 px-5 py-14 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="max-w-xl" data-reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
            Index
          </p>
          <h2
            id="ideas-title"
            className="mt-3 font-display text-4xl leading-[1.05] tracking-[-0.03em] text-ivory md:text-5xl"
          >
            Ideas
          </h2>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2">
          {cards.map((card) => (
            <article key={card.title} data-reveal className="flex flex-col">
              <div className="group relative aspect-[16/9] overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
                />
              </div>
              <h3 className="mt-5 font-display text-[1.85rem] leading-[1.12] tracking-tight text-ivory md:text-[2.05rem]">
                {card.title}
              </h3>
              <p className="mt-2 max-w-md text-[15px] leading-snug text-ivory-dim">
                {card.thesis}
              </p>
              <EssayDrawer title={card.title}>{card.body}</EssayDrawer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
