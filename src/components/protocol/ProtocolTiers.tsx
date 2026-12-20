import Image from "next/image";
import { VedicText } from "@/components/VedicTerm";
import { Reveal } from "@/components/protocol/Reveal";

const tiers = [
  {
    href: "#codex",
    image: "/protocol/codex-edition.webp",
    alt: "A black clothbound codex with a gold orbital diagram, beside a brass tuning fork",
    crop: "object-[58%_42%]",
    eyebrow: "Tier 1 · Blueprint",
    title: "Satya Longevity Codex",
    role: "The operating manual: full printable daily rhythm across all six starting points plus three lossless practice tracks.",
    price: "$27",
    action: "See the Codex ↓",
  },
  {
    href: "#rasayana",
    image: "/protocol/rasayana-botanicals.webp",
    alt: "Shilajit resin in a brass dish, with roots, saffron threads, and a drop of oil on dark stone",
    crop: "object-[68%_48%]",
    eyebrow: "Tier 2 · Daily Inputs",
    title: "Classical Rasayana Botanicals",
    role: "Curated partner preparations supporting Ojas, Agni, and constitutional reserve, matched to your daily rhythm.",
    price: null,
    action: "See the botanicals ↓",
  },
  {
    href: "#artifacts",
    image: "/protocol/metal-artifacts-gallery.webp",
    alt: "A square brushed-metal plate etched with gold circles, mounted on a dark wall",
    crop: "object-[78%_center]",
    eyebrow: "Tier 3 · Environment Anchors",
    title: "Yantra & Yuga Plates",
    role: "3mm brushed-aluminum Sri Yantra and Maha-Yuga Wheel (16×20 in) for the wall where you keep your practice.",
    price: "$98",
    action: "See the artifacts ↓",
  },
] as const;

export function ProtocolTiers() {
  return (
    <section id="tiers" className="scroll-mt-28 border-t border-ivory/10 px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <h2 className="font-display text-3xl leading-[1.15] tracking-[-0.03em] text-ivory md:text-4xl">
            One system, three tiers
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory-dim">
            Start with the blueprint, add the daily inputs, anchor the space.
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {tiers.map((tier) => (
            <Reveal key={tier.href}>
              <a
                href={tier.href}
                className="group flex h-full min-h-[200px] flex-col overflow-hidden rounded-[1.35rem] border border-ivory/10 bg-surface transition-colors duration-500 hover:border-gold/40 md:min-h-[220px] md:max-h-[240px]"
              >
                <div className="relative h-[88px] overflow-hidden md:h-[92px]">
                  <Image
                    src={tier.image}
                    alt={tier.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`object-cover ${tier.crop} transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                  />
                </div>
                <div className="flex flex-1 flex-col px-4 py-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                    {tier.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl tracking-tight text-ivory">
                    <VedicText text={tier.title} />
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ivory-dim">
                    <VedicText text={tier.role} />
                  </p>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                    {tier.price ? (
                      <p className="font-display text-2xl tracking-[-0.03em] text-ivory">
                        {tier.price}
                      </p>
                    ) : (
                      <span />
                    )}
                    <span className="text-[12px] tracking-[0.04em] text-gold">
                      {tier.action}
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
