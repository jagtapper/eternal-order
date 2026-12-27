"use client";

import { useMemo, useState } from "react";
import { festivals2027, type FestivalId } from "@/data/familyGuides";

type Audience = "workplace" | "school";

function buildLetter({
  audience,
  selected,
  name,
  recipient,
  dates,
  coverage,
}: {
  audience: Audience;
  selected: FestivalId[];
  name: string;
  recipient: string;
  dates: string;
  coverage: string;
}) {
  const person = name.trim() || "[Your name]";
  const to =
    recipient.trim() ||
    (audience === "workplace" ? "[Manager's name]" : "[Teacher or office name]");
  const chosen = festivals2027.filter((item) => selected.includes(item.id));
  const festivalLine =
    chosen.length > 0
      ? chosen.map((item) => item.name).join(", ")
      : "[Festival names]";
  const dateLine =
    dates.trim() ||
    (chosen.length > 0
      ? chosen.map((item) => `${item.name}: ${item.usDate}`).join("; ")
      : "[Dates]");
  const cover =
    coverage.trim() ||
    (audience === "workplace"
      ? "I will finish time-sensitive work ahead of the day and leave a coverage note."
      : "I will help my child catch up on missed classwork.");

  if (audience === "school") {
    return `Dear ${to},

I am writing to request an excused absence for ${person} for ${festivalLine}. Our family keeps these days as Sanatan Dharma festival observances. The dates we are requesting are: ${dateLine}.

This is a dharmic festival observance for our household. ${cover} Thank you for considering this request and for supporting students who keep a festival calendar at home.

Sincerely,
[Parent or guardian name]`;
  }

  return `Dear ${to},

I am writing to request time off for ${festivalLine}. I keep these days as Sanatan Dharma festival observances. The dates I am requesting are: ${dateLine}.

I am glad to plan coverage in advance. ${cover} Please let me know if you need any other detail for the schedule.

Thank you,
${person}`;
}

export function AccommodationLetter() {
  const [audience, setAudience] = useState<Audience>("workplace");
  const [selected, setSelected] = useState<FestivalId[]>(["diwali"]);
  const [name, setName] = useState("");
  const [recipient, setRecipient] = useState("");
  const [dates, setDates] = useState("");
  const [coverage, setCoverage] = useState("");
  const [copied, setCopied] = useState(false);

  const text = useMemo(
    () =>
      buildLetter({
        audience,
        selected,
        name,
        recipient,
        dates,
        coverage,
      }),
    [audience, selected, name, recipient, dates, coverage],
  );

  function toggle(id: FestivalId) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  async function copyText() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="mt-14 grid gap-8 lg:grid-cols-2">
      <div className="no-print rounded-[1.75rem] border border-ivory/10 bg-surface px-5 py-6 md:px-7">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ivory">
          Accommodation letter generator
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
          Choose workplace or school, pick festivals, then copy or print the letter.
          This is a polite request, not legal advice.
        </p>

        <div className="mt-6 flex gap-2">
          {(["workplace", "school"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setAudience(item)}
              className={`h-10 rounded-full px-4 text-[13px] tracking-[0.04em] ${
                audience === item
                  ? "bg-gold text-ink"
                  : "border border-ivory/14 text-ivory"
              }`}
            >
              {item === "workplace" ? "Workplace" : "School"}
            </button>
          ))}
        </div>

        <fieldset className="mt-6">
          <legend className="text-[13px] tracking-[0.04em] text-ivory">Festivals</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {festivals2027.map((festival) => (
              <label
                key={festival.id}
                className="flex items-start gap-2 text-sm text-ivory-dim"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(festival.id)}
                  onChange={() => toggle(festival.id)}
                  className="mt-1"
                />
                <span>{festival.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 grid gap-4">
          <Field
            label={audience === "school" ? "Student name" : "Your name"}
            value={name}
            onChange={setName}
          />
          <Field
            label={audience === "school" ? "Teacher or office" : "Manager name"}
            value={recipient}
            onChange={setRecipient}
          />
          <Field
            label="Dates (optional)"
            value={dates}
            onChange={setDates}
            placeholder="Leave blank to use the 2027 US dates"
          />
          <label className="block text-[13px] tracking-[0.04em] text-ivory">
            Coverage note (optional)
            <textarea
              value={coverage}
              onChange={(event) => setCoverage(event.target.value)}
              rows={3}
              className="mt-2 w-full rounded-[1.25rem] border border-ivory/14 bg-ink px-5 py-3 text-[15px] text-ivory outline-none focus-visible:border-gold"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={copyText}
            className="inline-flex h-11 items-center rounded-full bg-gold px-5 text-[13px] tracking-[0.04em] text-ink hover:bg-[#e4a05a]"
          >
            {copied ? "Copied" : "Copy Text"}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-11 items-center rounded-full border border-ivory/14 px-5 text-[13px] tracking-[0.04em] text-ivory hover:border-gold/40"
          >
            Print / Save PDF
          </button>
        </div>
      </div>

      <div className="print-letter rounded-[1.75rem] border border-ivory/10 bg-ink-2 px-5 py-6 md:px-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
          Preview
        </p>
        <pre className="mt-4 whitespace-pre-wrap font-sans text-[15px] leading-relaxed text-ivory">
          {text}
        </pre>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block text-[13px] tracking-[0.04em] text-ivory">
      {label}
      <input
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-12 w-full rounded-full border border-ivory/14 bg-ink px-5 text-[15px] text-ivory outline-none placeholder:text-ivory-dim/70 focus-visible:border-gold"
      />
    </label>
  );
}
