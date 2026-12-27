"use client";

import { FormEvent, useId, useState } from "react";

type Status = "idle" | "saving" | "done" | "error";

const WEB3FORMS = "https://api.web3forms.com/submit";

export function MichiganInquiry() {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    setMessage("");

    const form = new FormData(event.currentTarget);
    const company = String(form.get("company") ?? "");
    if (company.trim()) {
      setStatus("done");
      setMessage("Thank you. We will read the note.");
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
          email: String(form.get("email") ?? ""),
          subject: "Eternal Order: Michigan listing or sponsorship inquiry",
          from_name: String(form.get("name") ?? "Michigan listing inquiry"),
          message: [
            `Name: ${String(form.get("name") ?? "")}`,
            `Organization: ${String(form.get("organization") ?? "")}`,
            `Note: ${String(form.get("note") ?? "")}`,
            "No membership.",
          ].join("\n"),
        }),
      });
      const data = (await response.json()) as { success?: boolean };
      if (!response.ok || !data.success) {
        setStatus("error");
        setMessage("Could not save it. Try again.");
        return;
      }
      setStatus("done");
      setMessage("Thank you. We will read the note.");
    } catch {
      setStatus("error");
      setMessage("Could not save it. Try again.");
    }
  }

  return (
    <section className="rounded-[1.75rem] border border-ivory/10 bg-surface px-5 py-8 md:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
        Listing
      </p>
      <h2 className="mt-3 font-display text-3xl tracking-[-0.03em] text-ivory">
        Community listing or sponsorship inquiry
      </h2>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory-dim">
        If a Michigan temple, mandal, or seva group should be listed, or if you
        want to ask about a sponsored listing, send a short note. No membership.
      </p>
      {status === "done" ? (
        <p role="status" className="mt-6 text-[15px] text-ivory">
          {message}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 grid max-w-xl gap-4">
          <label className="block text-[13px] text-ivory">
            Name
            <input
              name="name"
              required
              className="mt-2 h-12 w-full rounded-full border border-ivory/14 bg-ink px-5 text-[15px] text-ivory outline-none focus-visible:border-gold"
            />
          </label>
          <label className="block text-[13px] text-ivory">
            Email
            <input
              name="email"
              type="email"
              required
              className="mt-2 h-12 w-full rounded-full border border-ivory/14 bg-ink px-5 text-[15px] text-ivory outline-none focus-visible:border-gold"
            />
          </label>
          <label className="block text-[13px] text-ivory">
            Organization
            <input
              name="organization"
              className="mt-2 h-12 w-full rounded-full border border-ivory/14 bg-ink px-5 text-[15px] text-ivory outline-none focus-visible:border-gold"
            />
          </label>
          <label className="block text-[13px] text-ivory">
            Note
            <textarea
              name="note"
              rows={4}
              required
              className="mt-2 w-full rounded-[1.25rem] border border-ivory/14 bg-ink px-5 py-3 text-[15px] text-ivory outline-none focus-visible:border-gold"
            />
          </label>
          <div className="sr-only" aria-hidden="true">
            <label htmlFor={`michigan-company-${uid}`}>Company</label>
            <input
              id={`michigan-company-${uid}`}
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <button
            type="submit"
            disabled={status === "saving"}
            className="inline-flex h-12 items-center justify-center rounded-full bg-gold px-5 text-[13px] tracking-[0.04em] text-ink hover:bg-[#e4a05a] disabled:opacity-60"
          >
            {status === "saving" ? "Saving" : "Send inquiry"}
          </button>
          {status === "error" ? (
            <p role="alert" className="text-sm text-gold">
              {message}
            </p>
          ) : null}
        </form>
      )}
    </section>
  );
}
