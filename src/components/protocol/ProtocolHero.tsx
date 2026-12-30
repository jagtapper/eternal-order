"use client";

import { useEffect, useRef } from "react";
import { VedicTerm } from "@/components/VedicTerm";

const DESKTOP_LOOP = "/protocol/hero-vessel-loop.mp4";
const MOBILE_LOOP = "/protocol/hero-vessel-loop-720p.mp4";
const POSTER = "/protocol/hero-vessel-loop-poster.webp";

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
    <section className="relative min-h-[34rem] overflow-hidden bg-ink max-md:min-h-[36rem] md:min-h-[620px] md:h-[78vh] md:max-h-[820px]">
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
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/35 to-transparent md:hidden"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-[1] mx-auto flex h-full max-w-[1180px] flex-col justify-end px-5 pb-[6.25rem] pt-28 max-md:min-h-[36rem] md:items-start md:justify-center md:px-8 md:pb-16 md:pt-24">
        <p className="relative z-10 max-w-xl font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
          <VedicTerm id="sharira-sadhana">Sharira-Sadhana</VedicTerm>
          <span className="mx-2 text-ivory/35">·</span>
          <span className="font-deva text-[15px] normal-case tracking-normal">
            <VedicTerm id="sharira-sadhana">शरीर-साधना</VedicTerm>
          </span>
          <span className="mx-2 text-ivory/35">·</span>
          Vessel &amp; Signal Protocol
        </p>
        <h1 className="relative z-0 mt-4 max-w-[14em] font-display text-4xl leading-[1.05] tracking-[-0.035em] text-ivory sm:text-5xl md:text-6xl">
          Strengthen the{" "}
          <span className="text-gold underline decoration-gold/55 decoration-dotted underline-offset-[0.14em]">
            vessel
          </span>{" "}
          for the long arc ahead
        </h1>
        <p className="relative z-10 mt-5 max-w-xl text-base leading-relaxed text-ivory-dim md:text-lg">
          <VedicTerm id="sharira-sadhana">Sharira-Sadhana</VedicTerm> offers
          personalized classical inputs for daily resilience, clarity, and
          rhythm: pick what fits you right now, get a tailored botanical and
          ritual protocol, and go straight to trusted products.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="#states"
            className="inline-flex items-center justify-center rounded-full bg-gold px-5 py-2.5 text-[13px] tracking-[0.04em] text-ink transition-colors duration-500 hover:bg-[#e4a05a]"
          >
            Find your starting point ↓
          </a>
          <a
            href="#rasayana"
            className="inline-flex items-center justify-center rounded-full border border-ivory/20 px-5 py-2.5 text-[13px] tracking-[0.04em] text-ivory transition-colors duration-500 hover:border-gold/50 hover:text-gold"
          >
            See personalized inputs ↓
          </a>
        </div>
        {/* Essay still in Bhau's review. Restore this link when /education/singularity-and-satya-yuga is published.
        <p className="mt-4">
          <a
            href="/education/singularity-and-satya-yuga"
            className="text-[13px] tracking-[0.04em] text-ivory-dim underline decoration-gold/40 underline-offset-4 transition-colors duration-500 hover:text-gold"
          >
            Why we think the Singularity and Satya Yuga may rhyme
          </a>
        </p>
        */}
      </div>
    </section>
  );
}
