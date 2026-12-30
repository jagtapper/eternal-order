import Image from "next/image";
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
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="flex min-w-0 flex-1 flex-col gap-6 sm:flex-row sm:items-center">
              <div className="relative aspect-[8/5] w-full overflow-hidden rounded-[1.2rem] border border-gold/25 bg-ink shadow-[0_0_32px_rgb(217_139_69_/_0.12)] sm:w-[13.5rem] sm:shrink-0 md:w-[16.5rem]">
                <Image
                  src="/home/vessel-cue-still.webp"
                  alt="A hammered copper vessel, fresh tulsi leaves and a small lit brass oil lamp on dark slate."
                  fill
                  sizes="(max-width: 640px) 100vw, 264px"
                  className="object-cover"
                />
              </div>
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
                  <VedicTerm id="sharira-sadhana">Sharira-Sadhana</VedicTerm>:
                  personalized classical botanicals and daily ritual tools to
                  strengthen the vessel for the long arc ahead.
                </p>
              </div>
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
