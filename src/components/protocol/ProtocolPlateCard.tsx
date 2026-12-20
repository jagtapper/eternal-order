"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { VedicText } from "@/components/VedicTerm";
import { ProtocolCommerceLink } from "@/components/protocol/ProtocolCommerceLink";
import { ARTIFACT_PRICE_LABEL } from "@/lib/protocolJson";

export function ProtocolPlateCard({
  title,
  href,
  image,
  orderLabel,
}: {
  title: string;
  href: string;
  image: string;
  orderLabel: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <article className="bg-ink px-6 py-8 md:px-8 md:py-10">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative mb-6 block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-ivory/10 bg-ink text-left"
      >
        <Image
          src={image}
          alt={`${title} 16×20 brushed-aluminum plate`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain object-center"
        />
        <span className="absolute bottom-3 left-3 rounded-full border border-ivory/20 bg-ink/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory">
          Inspect the plate
        </span>
      </button>
      <h3 className="font-display text-3xl tracking-tight text-ivory">
        <VedicText text={title} />
      </h3>
      <p className="mt-3 font-display text-4xl tracking-[-0.04em] text-ivory">
        {ARTIFACT_PRICE_LABEL}
      </p>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
        16×20 in · 3mm Brushed Aluminum
      </p>
      <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-ivory-dim">
        A fixed point of regard for the wall where the practice is kept. Open the
        preview to inspect the artwork before ordering.
      </p>
      <div className="mt-8">
        {href ? (
          <div>
            <ProtocolCommerceLink
              href={href}
              event="protocol_artifact_click"
              params={{ artifact_name: title }}
              className="group inline-flex items-center gap-3 rounded-full bg-gold px-5 py-2.5 text-[13px] tracking-[0.04em] text-ink transition-colors duration-500 hover:bg-[#e4a05a]"
              showArrow
            >
              <span>{orderLabel}</span>
            </ProtocolCommerceLink>
            <p className="mt-2 text-[12px] text-stone">Checkout via Stripe ↗</p>
          </div>
        ) : (
          <p className="inline-flex items-center rounded-full border border-ivory/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
            Coming Soon
          </p>
        )}
      </div>

      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/85 p-4"
              role="dialog"
              aria-modal="true"
              aria-label={`${title} preview`}
              onClick={() => setOpen(false)}
            >
              <div
                className="relative w-full max-w-3xl overflow-hidden rounded-[1.5rem] border border-gold/30 bg-ink"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="flex justify-center bg-ink px-4 pt-4">
                  <div className="relative aspect-[4/5] h-[min(70vh,36rem)] max-w-full">
                    <Image
                      src={image}
                      alt={`${title} plate preview`}
                      fill
                      sizes="90vw"
                      className="object-contain object-center"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <div>
                    <p className="font-display text-2xl text-ivory">
                      <VedicText text={title} />
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-gold">
                      16×20 in · 3mm Brushed Aluminum · {ARTIFACT_PRICE_LABEL}
                    </p>
                  </div>
                  <button
                    type="button"
                    autoFocus
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-ivory/20 px-4 py-2 text-[13px] text-ivory"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </article>
  );
}
