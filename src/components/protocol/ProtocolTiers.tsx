import { Reveal } from "@/components/protocol/Reveal";
import { VedicTerm } from "@/components/VedicTerm";

const steps = [
  {
    eyebrow: "01",
    title: "Pick what fits you right now",
    role: "Choose the daily-routine description that matches how your days actually run.",
    href: "#states",
    action: "Choose a starting point ↓",
  },
  {
    eyebrow: "02",
    title: "Get a tailored protocol",
    role: "See the matching daily rhythm and the classical botanicals and ritual tools that fit it.",
    href: "#states",
    action: "See the starting plan ↓",
  },
  {
    eyebrow: "03",
    title: "Open the matching product pages",
    role: "Go straight to the product page for each matched preparation or ritual tool.",
    href: "#rasayana",
    action: "See personalized inputs ↓",
  },
] as const;

export function ProtocolTiers() {
  return (
    <section id="tiers" className="scroll-mt-28 border-t border-ivory/10 px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
            Personalized Inputs
          </p>
          <h2 className="mt-3 font-display text-3xl leading-[1.15] tracking-[-0.03em] text-ivory md:text-4xl">
            Classical botanicals and daily ritual tools
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ivory-dim">
            Match your current routine to a short list of{" "}
            <VedicTerm id="rasayana">Rasayana</VedicTerm> preparations and
            practice tools, then open the verified product pages directly.
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <Reveal key={step.eyebrow}>
              <a
                href={step.href}
                className="group flex h-full min-h-[180px] flex-col rounded-[1.35rem] border border-ivory/10 bg-surface px-5 py-5 transition-colors duration-500 hover:border-gold/40"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                  {step.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-xl tracking-tight text-ivory">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-ivory-dim">
                  {step.role}
                </p>
                <span className="mt-auto pt-4 text-[12px] tracking-[0.04em] text-gold">
                  {step.action}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
