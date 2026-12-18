"use client";

import { ArrowDown } from "@phosphor-icons/react";
import { useEffect, useRef } from "react";
import { VedicTerm } from "@/components/VedicTerm";

const DESKTOP_LOOP = "/protocol/hero-vessel-loop.mp4";
const MOBILE_LOOP = "/protocol/hero-vessel-loop-720p.mp4";
const POSTER = "/protocol/hero-vessel-loop-poster.webp";

const jumps = [
  { href: "#codex", label: "Codex" },
  { href: "#rasayana", label: "Rasayana" },
  { href: "#artifacts", label: "Artifacts" },
] as const;

export function ProtocolHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 767px)");

    const sync = () => {
      if (reduce.matches) {
        video.removeAttribute("src");
        video.load();
        video.dataset.ready = "false";
        return;
      }
      const next = mobile.matches ? MOBILE_LOOP : DESKTOP_LOOP;
      if (video.getAttribute("src") !== next) {
        video.dataset.ready = "false";
        video.src = next;
        video.load();
      }
      video.play().catch(() => {});
    };

    const onReady = () => {
      if (!reduce.matches) video.dataset.ready = "true";
    };

    sync();
    video.addEventListener("playing", onReady);
    reduce.addEventListener("change", sync);
    mobile.addEventListener("change", sync);
    return () => {
      video.removeEventListener("playing", onReady);
      reduce.removeEventListener("change", sync);
      mobile.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section className="relative h-[88vh] min-h-[36rem] overflow-hidden bg-ink">
      <picture className="absolute inset-0">
        <source
          media="(max-width: 767px)"
          srcSet="/protocol/hero-vessel-mobile-4x5.webp"
        />
        <img
          src="/protocol/hero-vessel.webp"
          alt="A brass armillary sphere on a dark stone plinth in still black water"
          className="h-full w-full object-cover object-[84%_42%] md:object-[72%_center]"
        />
      </picture>

      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-[84%_42%] opacity-0 transition-opacity duration-700 data-[ready=true]:opacity-100 motion-reduce:hidden md:object-[72%_center]"
        poster={POSTER}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-[1] mx-auto flex h-full max-w-[1180px] flex-col justify-end px-5 pb-10 md:px-8 md:pb-14">
        <p className="relative z-10 font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
          <VedicTerm name="sharira-sadhana">Sharira-Sadhana</VedicTerm>
          <span className="mx-2 text-ivory/35">·</span>
          <span className="font-deva text-[15px] normal-case tracking-normal">
            <VedicTerm name="sharira-sadhana">शरीर-साधना</VedicTerm>
          </span>
        </p>
        <h1 className="relative z-0 mt-4 max-w-[11em] font-display text-4xl leading-[1.02] tracking-[-0.035em] text-ivory sm:text-6xl md:text-7xl">
          The Vessel &amp; Signal Protocol
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-ivory-dim md:text-lg">
          Circadian discipline for longevity across the{" "}
          <VedicTerm name="yuga">Yuga</VedicTerm> cycle.
        </p>
        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center">
          <a
            href="#states"
            className="inline-flex items-center gap-2 text-[13px] tracking-[0.06em] text-ivory transition-colors duration-500 hover:text-gold"
          >
            Explore the protocol
            <ArrowDown size={14} weight="light" />
          </a>
          <nav aria-label="Protocol sections" className="flex flex-wrap gap-2">
            {jumps.map((item) =>
              item.label === "Rasayana" ? (
                <span
                  key={item.href}
                  className="rounded-full border border-ivory/15 px-3.5 py-1.5 text-[12px] tracking-[0.08em] text-ivory-dim"
                >
                  <VedicTerm name="rasayana">Rasayana</VedicTerm>
                </span>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-ivory/15 px-3.5 py-1.5 text-[12px] tracking-[0.08em] text-ivory-dim transition-colors duration-500 hover:border-gold/50 hover:text-ivory"
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>
        </div>
      </div>
    </section>
  );
}
