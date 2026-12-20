"use client";

import { useState } from "react";
import { RASAYANA_MATCHER_PROMPT } from "@/lib/protocolJson";

export function ProtocolRasayanaMatcher() {
  const [copied, setCopied] = useState(false);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(RASAYANA_MATCHER_PROMPT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-6 max-w-2xl rounded-2xl border border-gold/25 bg-ink/55 px-4 py-4 backdrop-blur-sm md:px-5">
      <p className="text-[15px] leading-relaxed text-ivory">
        Skip the 200-item catalog — let your Yuga Signal bot pick the 1–2
        preparations for your routine.
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={copyPrompt}
          className="inline-flex items-center justify-center rounded-full bg-gold px-5 py-2.5 text-[13px] tracking-[0.04em] text-ink transition-colors duration-500 hover:bg-[#e4a05a]"
        >
          {copied ? "Copied" : "Copy Rasayana matcher prompt for Yuga Signal"}
        </button>
        <a
          href="#states"
          className="inline-flex items-center justify-center rounded-full border border-ivory/20 px-5 py-2.5 text-[13px] tracking-[0.04em] text-ivory transition-colors duration-500 hover:border-gold/50 hover:text-gold"
        >
          Or pick your starting point above ↑
        </a>
      </div>
    </div>
  );
}
