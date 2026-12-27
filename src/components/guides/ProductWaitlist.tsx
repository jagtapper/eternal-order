"use client";

import { FormEvent, useId, useState } from "react";

type Status = "idle" | "saving" | "done" | "error";

const WEB3FORMS = "https://api.web3forms.com/submit";

export function ProductWaitlist({
  product,
  heading,
  lede,
}: {
  product: string;
  heading: string;
  lede: string;
}) {
  const uid = useId();
  const emailId = `waitlist-email-${uid}`;
  const companyId = `waitlist-company-${uid}`;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    setMessage("");

    const form = new FormData(event.currentTarget);
    const company = String(form.get("company") ?? "");
    const submittedEmail = String(form.get("email") ?? "");

    if (company.trim()) {
      setStatus("done");
      setEmail("");
      setMessage("You are on the waitlist. We will write when the file is ready.");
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
          subject: `Eternal Order waitlist: ${product}`,
          from_name: "Eternal Order",
          message: `Waitlist for ${product}. Standalone digital product. No membership.`,
        }),
      });
      const data = (await response.json()) as { success?: boolean };
      if (!response.ok || !data.success) {
        setStatus("error");
        setMessage("Could not save it. Try again.");
        return;
      }
      setStatus("done");
      setEmail("");
      setMessage("You are on the waitlist. We will write when the file is ready.");
    } catch {
      setStatus("error");
      setMessage("Could not save it. Try again.");
    }
  }

  return (
    <section className="rounded-[1.75rem] border border-gold/25 bg-raised px-5 py-8 md:px-8 md:py-9">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
        Digital product
      </p>
      <h2 className="mt-3 font-display text-3xl tracking-[-0.03em] text-ivory md:text-4xl">
        {heading}
      </h2>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory-dim">{lede}</p>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone">
        Checkout is not open yet. Leave an email for the waitlist. This is a standalone
        file, not a membership.
      </p>

      {status === "done" ? (
        <p role="status" className="mt-6 max-w-xl text-[15px] leading-relaxed text-ivory">
          {message}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 max-w-xl">
          <label htmlFor={emailId} className="block text-[13px] tracking-[0.04em] text-ivory">
            Email
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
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
              className="inline-flex h-12 items-center justify-center rounded-full border border-gold/70 bg-gold/10 px-5 text-[13px] tracking-[0.04em] text-gold hover:bg-gold hover:text-ink disabled:opacity-60"
            >
              {status === "saving" ? "Saving" : "Join the waitlist"}
            </button>
          </div>
          {status === "error" ? (
            <p role="alert" className="mt-2 text-sm text-gold">
              {message}
            </p>
          ) : null}
        </form>
      )}
    </section>
  );
}
