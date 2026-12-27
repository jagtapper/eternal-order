"use client";

import { useMemo, useState } from "react";

const festivals = ["Diwali", "Holi", "Navratri", "a home festival"] as const;

function letterText({
  childName,
  grade,
  teacherName,
  festival,
  parentName,
}: {
  childName: string;
  grade: string;
  teacherName: string;
  festival: string;
  parentName: string;
}) {
  const child = childName.trim() || "[Child's name]";
  const gradeLabel = grade.trim() || "[Grade]";
  const teacher = teacherName.trim() || "[Teacher's name]";
  const topic = festival.trim() || "a family festival";
  const parent = parentName.trim() || "[Parent or guardian name]";

  return `Dear ${teacher},

I am writing as the parent of ${child} in ${gradeLabel}. Our family keeps Hindu festivals at home. While schools and forms often use the word Hinduism, our household practices Sanatan Dharma, a timeless philosophical way of life focused on universal principles such as truth (satya), non-harm (ahimsa), and harmony with nature.

${child} may mention lamps, colors, sweets, or a family gathering. These are festival and cultural observances, not a request for the class to take on our home practice. If ${topic} comes up this year, I would be glad to share a short, classroom-friendly note.

If it helps, I can send a one-page handout, suggest a book, or answer a question after school.

Thank you for making room for every child's home life with care.

Warmly,
${parent}`;
}

export function TeacherLetter() {
  const [childName, setChildName] = useState("");
  const [grade, setGrade] = useState("");
  const [teacherName, setTeacherName] = useState("");
  const [festival, setFestival] = useState<(typeof festivals)[number]>("Diwali");
  const [parentName, setParentName] = useState("");
  const [copied, setCopied] = useState(false);

  const text = useMemo(
    () => letterText({ childName, grade, teacherName, festival, parentName }),
    [childName, grade, teacherName, festival, parentName],
  );

  async function copyText() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="mt-14 grid gap-8 lg:grid-cols-2">
      <div className="no-print rounded-[1.75rem] border border-ivory/10 bg-surface px-5 py-6 md:px-7">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ivory">
          Parent-to-teacher letter
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
          Fill the fields, then copy the letter or print it as a PDF from your browser.
        </p>
        <div className="mt-6 grid gap-4">
          <Field label="Child's name" value={childName} onChange={setChildName} />
          <Field label="Grade" value={grade} onChange={setGrade} />
          <Field label="Teacher's name" value={teacherName} onChange={setTeacherName} />
          <label className="block text-[13px] tracking-[0.04em] text-ivory">
            Festival or topic
            <select
              value={festival}
              onChange={(event) =>
                setFestival(event.target.value as (typeof festivals)[number])
              }
              className="mt-2 h-12 w-full rounded-full border border-ivory/14 bg-ink px-5 text-[15px] text-ivory outline-none focus-visible:border-gold"
            >
              {festivals.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <Field label="Your name" value={parentName} onChange={setParentName} />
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
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-[13px] tracking-[0.04em] text-ivory">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-12 w-full rounded-full border border-ivory/14 bg-ink px-5 text-[15px] text-ivory outline-none focus-visible:border-gold"
      />
    </label>
  );
}
