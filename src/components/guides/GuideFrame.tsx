import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { VedicText } from "@/components/VedicTerm";

export function GuideFrame({
  kicker,
  title,
  lede,
  image,
  alt,
  parentHref = "/education",
  parentLabel = "Education",
  children,
}: {
  kicker: string;
  title: string;
  lede: string;
  image: string;
  alt: string;
  parentHref?: string;
  parentLabel?: string;
  children: ReactNode;
}) {
  return (
    <article className="px-5 pb-24 pt-32 md:px-8 md:pt-36">
      <div className="mx-auto max-w-[760px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
          <Link href={parentHref} className="hover:text-ivory">
            {parentLabel}
          </Link>
          <span className="mx-2 text-ivory/20">/</span>
          {kicker}
        </p>
        <h1 className="mt-5 font-display text-4xl leading-[1.08] tracking-[-0.03em] text-ivory md:text-6xl">
          <VedicText text={title} />
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ivory-dim">
          <VedicText text={lede} />
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-[980px]">
        <div className="media-frame">
          <div className="relative aspect-[16/9] overflow-hidden">
            <Image
              src={image}
              alt={alt}
              fill
              priority
              sizes="980px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-[980px]">{children}</div>
    </article>
  );
}

export function GuideSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-14 first:mt-0">
      <h2 className="font-display text-3xl tracking-[-0.03em] text-ivory md:text-4xl">
        <VedicText text={title} />
      </h2>
      <div className="prose-scout mt-5 max-w-[720px]">{children}</div>
    </section>
  );
}

export function FaqList({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <section className="mt-14">
      <h2 className="font-display text-3xl tracking-[-0.03em] text-ivory md:text-4xl">
        Questions families ask
      </h2>
      <dl className="mt-6 grid gap-4">
        {items.map((item) => (
          <div
            key={item.question}
            className="rounded-[1.25rem] border border-ivory/10 bg-surface px-5 py-5"
          >
            <dt className="font-display text-xl tracking-tight text-ivory">
              <VedicText text={item.question} />
            </dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-ivory-dim">
              <VedicText text={item.answer} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
