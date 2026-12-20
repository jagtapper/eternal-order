"use client";

import { useState } from "react";
import { PROTOCOL_BOT_PROMPT } from "@/lib/protocolJson";

export function ProtocolAgentCue() {
  const [copied, setCopied] = useState(false);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(PROTOCOL_BOT_PROMPT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-8 rounded-2xl border border-gold/25 bg-gold/[0.06] px-4 py-4 md:px-5">
      <p className="font-display text-lg tracking-tight text-ivory">
        Prefer to let your AI choose?
      </p>
      <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-ivory-dim">
        Point your Yuga Signal bot (or any AI assistant) at this page to match
        your daily routine to the highest-value protocol.
      </p>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={copyPrompt}
          className="inline-flex items-center justify-center rounded-full border border-gold/40 px-4 py-2 text-[13px] tracking-[0.04em] text-gold transition-colors duration-500 hover:border-gold hover:text-ivory"
        >
          {copied ? "Copied" : "Copy prompt for your bot"}
        </button>
        <a
          href="/protocol.json"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[13px] tracking-[0.04em] text-ivory-dim transition-colors duration-500 hover:text-gold"
        >
          View agent spec (`/protocol.json`)
        </a>
      </div>
    </div>
  );
}
