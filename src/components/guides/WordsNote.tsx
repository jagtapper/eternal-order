import { VedicTerm } from "@/components/VedicTerm";

const comparison = [
  {
    feature: "Origin",
    sanatana: "Internal name (endonym) from Sanskrit",
    hindu: "External name (exonym) from Persian and English",
  },
  {
    feature: "Literal meaning",
    sanatana: "Eternal Order or Perennial Law",
    hindu: "The collective traditions of the people of the Sindhu region",
  },
  {
    feature: "Core focus",
    sanatana: "Universal principles: truth, non-harm, and harmony with the order of things",
    hindu: "A socio-historical, cultural, and legal umbrella for diverse Indian traditions",
  },
  {
    feature: "Structure",
    sanatana: "A decentralized philosophical way of life, with no single founder or fixed dogma",
    hindu: "An umbrella term used in demographics, law, and comparative study",
  },
] as const;

export function WordsNote({
  variant = "full",
}: {
  variant?: "full" | "compact";
}) {
  if (variant === "compact") {
    return (
      <aside className="mt-10 rounded-[1.75rem] border border-gold/25 bg-surface px-5 py-6 md:px-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
          A note on words
        </p>
        <h2 className="mt-3 font-display text-2xl tracking-[-0.03em] text-ivory md:text-3xl">
          Why we say Sanatan Dharma
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ivory-dim">
          Search and school forms often say Hindu or Hinduism. Those are outsider
          names.{" "}
          <VedicTerm id="sanatan-dharma">Sanatan Dharma</VedicTerm> is the
          internal name: Eternal Order, a lived way of life. This site keeps the
          search words so the page can be found, then centers the philosophy.
        </p>
      </aside>
    );
  }

  return (
    <section className="mt-14 rounded-[1.75rem] border border-gold/25 bg-surface px-5 py-7 md:px-8 md:py-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
        A note on words
      </p>
      <h2 className="mt-3 font-display text-3xl tracking-[-0.03em] text-ivory md:text-4xl">
        Why we say Sanatan Dharma
      </h2>
      <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ivory-dim">
        <VedicTerm id="sanatan-dharma">Sanatan Dharma</VedicTerm> is the
        traditional internal name for this philosophy and lived way of life.
        Hinduism is a modern external umbrella that grew from a geographical
        label for people living east of the Indus River.
      </p>

      <h3 className="mt-8 font-display text-2xl tracking-tight text-ivory">
        Where the word Hindu comes from
      </h3>
      <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ivory-dim">
        The word Hindu has no origin in ancient Sanskrit scriptures such as the{" "}
        <VedicTerm id="rgveda">Vedas</VedicTerm> or{" "}
        <VedicTerm id="upanishad">Upanishads</VedicTerm>. It is an exonym, a
        name given by outsiders, that
        moved through a chain of linguistic shifts:
      </p>
      <ol className="mt-4 max-w-3xl list-decimal space-y-3 pl-5 text-[15px] leading-relaxed text-ivory-dim">
        <li>
          Sanskrit <VedicTerm id="sindhu">Sindhu</VedicTerm>: in ancient
          Sanskrit, Sindhu was the name of the Indus River and, by extension,
          the region around it.
        </li>
        <li>
          Old Persian Hindu: around the 6th century BCE, the Achaemenid
          Persians encountered the region. In Old Persian, the Sanskrit s sound
          regularly shifted to an h sound. Sindhu became Hindu, referring to
          the river and the people living beyond it.
        </li>
        <li>
          Greek and Latin Indos, then India: when the Greeks adopted the
          Persian term, they dropped the aspirated h. Hindu became Indos, which
          eventually gave English the words Indus and India.
        </li>
        <li>
          Medieval to colonial Hinduism: for centuries, Hindu remained a
          geographical and cultural identifier. During the 18th and 19th
          centuries, European scholars and British colonial administrators
          added the suffix ism to create Hinduism, grouping diverse traditions
          into a single Western-style umbrella label for legal and census use.
        </li>
      </ol>

      <h3 className="mt-8 font-display text-2xl tracking-tight text-ivory">
        Sanatan Dharma, the internal name
      </h3>
      <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ivory-dim">
        <VedicTerm id="sanatana">Sanatana</VedicTerm> means eternal.{" "}
        <VedicTerm id="dharma">Dharma</VedicTerm> means cosmic law, duty, and
        the nature of things. Together they name an Eternal Order or Perennial
        Law. The focus here is philosophy and a lived way of life, where inner
        inquiry and practice meet objective reality. The structure is
        decentralized and non-sectarian, with no single founder or fixed dogma.
        Principles such as <VedicTerm id="satya">Satya</VedicTerm> and{" "}
        <VedicTerm id="ahimsa">Ahimsa</VedicTerm> sit at the center.
      </p>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-ivory/10 text-ivory">
              <th className="py-3 pr-4 font-medium">Feature</th>
              <th className="py-3 pr-4 font-medium">Sanatana Dharma</th>
              <th className="py-3 font-medium">Hinduism</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((row) => (
              <tr key={row.feature} className="border-b border-ivory/8 align-top">
                <td className="py-3 pr-4 text-gold">{row.feature}</td>
                <td className="py-3 pr-4 text-ivory-dim">{row.sanatana}</td>
                <td className="py-3 text-ivory-dim">{row.hindu}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-ivory-dim">
        In everyday US conversation the two terms are often used
        interchangeably. This journal keeps Hindu and Hinduism in titles and
        URLs so a search can land here, then uses Sanatan Dharma for the
        timeless, non-sectarian, universal nature of the philosophy.
      </p>
    </section>
  );
}
