"use client";

import { useEffect, useState } from "react";

const DESKTOP_VIDEO = "/home/home-hero-loop.mp4";
const MOBILE_VIDEO = "/home/home-hero-loop-720p.mp4";
const DESKTOP_POSTER = "/home/home-hero-loop-poster.webp";
const MOBILE_POSTER = "/home/home-hero-mobile-4x5.webp";
const DESKTOP_STILL = "/home/home-hero.webp";
const MOBILE_STILL = "/home/home-hero-mobile-4x5.webp";

const ALT =
  "A dark basalt meridian sundial reflected in still water, open obsidian sky to the left and golden dawn light to the right";

const NARROW = "(max-width: 768px)";

/**
 * Ambient hero. The still is the first paint and the reduced-motion view.
 * The loop is mounted only after the client confirms motion is allowed,
 * so a reduced-motion visitor never requests a video file.
 */
export function HeroMedia() {
  const [video, setVideo] = useState<{ src: string; poster: string } | null>(
    null,
  );

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia(NARROW);

    const apply = () => {
      if (motion.matches) {
        setVideo(null);
        return;
      }
      const mobile = narrow.matches;
      setVideo({
        src: mobile ? MOBILE_VIDEO : DESKTOP_VIDEO,
        poster: mobile ? MOBILE_POSTER : DESKTOP_POSTER,
      });
    };

    apply();
    motion.addEventListener("change", apply);
    narrow.addEventListener("change", apply);
    return () => {
      motion.removeEventListener("change", apply);
      narrow.removeEventListener("change", apply);
    };
  }, []);

  if (!video) {
    return (
      <picture>
        <source media={NARROW} srcSet={MOBILE_STILL} />
        <img
          src={DESKTOP_STILL}
          alt={ALT}
          fetchPriority="high"
          decoding="async"
          className="hero-still absolute inset-0 h-full w-full object-cover"
        />
      </picture>
    );
  }

  return (
    <video
      key={video.src}
      className="hero-still absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={video.poster}
      aria-hidden="true"
      ref={(node) => {
        if (!node) return;
        node.muted = true;
        node.defaultMuted = true;
        const pending = node.play();
        if (pending) pending.catch(() => {});
      }}
    >
      <source src={video.src} type="video/mp4" />
    </video>
  );
}
