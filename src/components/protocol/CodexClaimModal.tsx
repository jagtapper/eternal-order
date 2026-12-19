"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

type ClaimState =
  | { status: "loading" }
  | { status: "ready"; email: string; downloadUrl: string }
  | { status: "error"; message: string };

function subscribe() {
  return () => {};
}

function readClaimSession(): string {
  const value = new URLSearchParams(window.location.search).get("claim_session") ?? "";
  return /^cs_[A-Za-z0-9_]+$/.test(value) ? value : "";
}

function clearClaimSession() {
  const url = new URL(window.location.href);
  url.searchParams.delete("claim_session");
  const next = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState(window.history.state, "", next);
}

export function CodexClaimModal() {
  const sessionId = useSyncExternalStore(subscribe, readClaimSession, () => "");
  const [claim, setClaim] = useState<ClaimState>({ status: "loading" });
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!sessionId || dismissed) return;
    const controller = new AbortController();
    fetch(`/api/stripe/claim?session_id=${encodeURIComponent(sessionId)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        const body = (await response.json()) as {
          ok?: boolean;
          customerEmail?: string;
          downloadUrl?: string;
          error?: string;
        };
        if (!response.ok || !body.ok || !body.downloadUrl) {
          throw new Error(body.error || "The Codex could not be claimed.");
        }
        setClaim({
          status: "ready",
          email: body.customerEmail || "",
          downloadUrl: body.downloadUrl,
        });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setClaim({
          status: "error",
          message: error instanceof Error ? error.message : "The Codex could not be claimed.",
        });
      });
    return () => controller.abort();
  }, [sessionId, dismissed]);

  if (!sessionId || dismissed) return null;

  function dismiss() {
    clearClaimSession();
    setDismissed(true);
  }

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="codex-claim-title"
    >
      <div className="w-full max-w-md rounded-[1.5rem] border border-[#D4AF37]/40 bg-[#0D1017] px-6 py-7 shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">
          Satya Longevity Codex
        </p>
        <h2
          id="codex-claim-title"
          className="mt-3 font-display text-3xl tracking-[-0.03em] text-[#f5ece0]"
        >
          Your Codex is ready
        </h2>

        {claim.status === "loading" ? (
          <p className="mt-4 text-[15px] leading-relaxed text-[#c4b49a]">
            Confirming the checkout…
          </p>
        ) : null}

        {claim.status === "error" ? (
          <p className="mt-4 text-[15px] leading-relaxed text-[#c4b49a]">{claim.message}</p>
        ) : null}

        {claim.status === "ready" ? (
          <div className="mt-4">
            <p className="text-[15px] leading-relaxed text-[#c4b49a]">
              {claim.email
                ? `A receipt is on its way to ${claim.email}.`
                : "The checkout is confirmed."}{" "}
              The download link stays valid for 7 days.
            </p>
            <a
              href={claim.downloadUrl}
              className="mt-6 inline-flex rounded-full bg-[#D4AF37] px-5 py-2.5 text-[13px] tracking-[0.04em] text-[#0D1017]"
            >
              Download Satya Longevity Codex (.ZIP)
            </a>
          </div>
        ) : null}

        <button
          type="button"
          onClick={dismiss}
          className="mt-6 text-[13px] text-[#c4b49a] transition-colors hover:text-[#f5ece0]"
        >
          Close
        </button>
      </div>
    </div>
  );
}
