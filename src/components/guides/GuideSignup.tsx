"use client";

import { FormEvent, useId, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";

type Status = "idle" | "saving" | "done" | "error";

const WEB3FORMS = "https://api.web3forms.com/submit";

export function GuideSignup({
  source,
  heading,
  lede,
  buttonLabel = "Send the free file",
  success,
  unlockKey,
  downloadHref,
  downloadLabel,
}: {
  source: string;
  heading: string;
  lede: string;
  buttonLabel?: string;
  success: string;
  unlockKey?: string;
  downloadHref?: string;
  downloadLabel?: string;
}) {
  const uid = useId();
  const emailId = `guide-email-${uid}`;
  const companyId = `guide-company-${uid}`;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    setMessage("");

    const form = new FormData(event.currentTarget);
    const company = String(form.get("company") ?? "");
    const submittedEmail = String(form.get("email") ?? "");

    if (company.trim()) {
      finish();
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus("error");
      setMessage("Could not save it. Try again.");
      return;
    }

    try {
      const response = await fetch(WEB3FORMS, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          email: submittedEmail,
          subject: `Eternal Order: ${source}`,
          from_name: "Eternal Order",
          message: `${source}. No membership.`,
        }),
      });
      const data = (await response.json()) as { success?: boolean };

      if (!response.ok || !data.success) {
        setStatus("error");
        setMessage("Could not save it. Try again.");
        return;
      }

      finish();
    } catch {
      setStatus("error");
      setMessage("Could not save it. Try again.");
    }
  }

  function finish() {
    setStatus("done");
    setEmail("");
    setMessage(success);
    if (unlockKey) {
      window.localStorage.setItem(unlockKey, "1");
      setUnlocked(true);
    }
  }

  return (
    <section className="rounded-[1.75rem] border border-ivory/10 bg-surface px-5 py-8 md:px-8 md:py-9">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
        Free file
      </p>
      <h2 className="mt-3 font-display text-3xl tracking-[-0.03em] text-ivory md:text-4xl">
        {heading}
      </h2>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory-dim">{lede}</p>

      {status === "done" || unlocked ? (
        <div className="mt-6">
          <p role="status" className="max-w-xl text-[15px] leading-relaxed text-ivory">
            {message || success}
          </p>
          {downloadHref ? (
            <a
              href={downloadHref}
              download
              className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-gold px-5 text-[13px] tracking-[0.04em] text-ink hover:bg-[#e4a05a]"
            >
              {downloadLabel ?? "Download the printable file"}
            </a>
          ) : null}
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 max-w-xl">
          <label htmlFor={emailId} className="block text-[13px] tracking-[0.04em] text-ivory">
            Email
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <input
              id={emailId}
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (status === "error") {
                  setStatus("idle");
                  setMessage("");
                }
              }}
              placeholder="you@example.com"
              className="h-12 min-w-0 flex-1 rounded-full border border-ivory/14 bg-ink px-5 text-[15px] text-ivory outline-none placeholder:text-ivory-dim/80 focus-visible:border-gold"
            />
            <div className="sr-only" aria-hidden="true">
              <label htmlFor={companyId}>Company</label>
              <input id={companyId} name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <button
              type="submit"
              disabled={status === "saving"}
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-gold px-5 text-[13px] tracking-[0.04em] text-ink hover:bg-[#e4a05a] disabled:opacity-60"
            >
              <span>{status === "saving" ? "Saving" : buttonLabel}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/10">
                <ArrowUpRight size={14} weight="light" />
              </span>
            </button>
          </div>
          {status === "error" ? (
            <p role="alert" className="mt-2 text-sm text-gold">
              {message}
            </p>
          ) : (
            <p className="mt-3 text-sm text-stone">No membership. The list is not sold.</p>
          )}
        </form>
      )}
    </section>
  );
}
