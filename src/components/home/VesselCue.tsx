import { VedicTerm } from "@/components/VedicTerm";
import { Button } from "@/components/ui/Button";

export function VesselCue() {
  return (
    <section
      aria-labelledby="vessel-protocol-cue"
      className="px-5 pb-8 pt-12 md:px-8 md:pb-12 md:pt-16"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="rounded-[1.75rem] border border-ivory/10 bg-surface px-6 py-8 md:px-10 md:py-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="relative z-10 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                <VedicTerm id="sharira-sadhana">Sharira-Sadhana</VedicTerm>
              </p>
              <p className="relative z-10 mt-2 font-deva text-xl text-gold">
                <VedicTerm id="sharira-sadhana">शरीर-साधना</VedicTerm>
              </p>
              <h2
                id="vessel-protocol-cue"
                data-split-reveal
                className="mt-4 font-display text-3xl leading-[1.1] tracking-[-0.03em] text-ivory md:text-5xl"
              >
                Vessel Protocol
              </h2>
              <p
                data-reveal
                className="mt-4 max-w-xl text-[15px] leading-relaxed text-ivory-dim md:text-base"
              >
                <VedicTerm id="sharira-sadhana">Sharira-Sadhana</VedicTerm> —
                prolong your longevity as we enter the{" "}
                <VedicTerm id="satya-yuga">Satya Yuga</VedicTerm>.
              </p>
            </div>
            <div data-reveal className="shrink-0">
              <Button href="/protocol" variant="ghost">
                Vessel Protocol
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
