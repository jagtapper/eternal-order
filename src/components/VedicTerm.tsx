"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  vedicGlossary,
  vedicMatchers,
  type VedicTermKey,
} from "@/data/vedicGlossary";

export function VedicTerm({
  name,
  children,
  className = "",
}: {
  name: VedicTermKey;
  children?: ReactNode;
  className?: string;
}) {
  const entry = vedicGlossary[name];
  const tipId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const openedByPointer = useRef(false);
  const wasOpenOnPointer = useRef(false);
  const lastTouchAt = useRef(0);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const button = buttonRef.current;
      const tip = tipRef.current;
      if (!button || !tip) return;
      const rect = button.getBoundingClientRect();
      const tipRect = tip.getBoundingClientRect();
      const pad = 12;
      let left = rect.left + rect.width / 2 - tipRect.width / 2;
      left = Math.max(pad, Math.min(left, window.innerWidth - tipRect.width - pad));
      const preferAbove = rect.top > window.innerHeight * 0.4;
      let top = preferAbove ? rect.top - tipRect.height - 8 : rect.bottom + 8;
      if (!preferAbove && top + tipRect.height > window.innerHeight - pad) {
        top = rect.top - tipRect.height - 8;
      }
      if (preferAbove && top < pad) top = rect.bottom + 8;
      top = Math.max(pad, Math.min(top, window.innerHeight - tipRect.height - pad));
      tip.style.left = `${left}px`;
      tip.style.top = `${top}px`;
      tip.style.visibility = "visible";
    };
    place();
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (buttonRef.current?.contains(target) || tipRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        tabIndex={0}
        data-vedic-term={name}
        aria-expanded={open}
        aria-describedby={open ? tipId : undefined}
        className={`inline cursor-help border-0 bg-transparent p-0 align-baseline font-[inherit] text-[length:inherit] leading-[inherit] tracking-[inherit] text-inherit underline decoration-gold/55 decoration-dotted underline-offset-[0.22em] transition-[text-decoration-color] duration-300 hover:decoration-gold focus-visible:decoration-gold ${className}`}
        onPointerEnter={(event) => {
          if (event.pointerType !== "mouse") return;
          if (Date.now() - lastTouchAt.current < 700) return;
          setOpen(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType !== "mouse") return;
          if (document.activeElement === buttonRef.current) return;
          setOpen(false);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onPointerDown={(event) => {
          event.stopPropagation();
          openedByPointer.current = true;
          wasOpenOnPointer.current =
            buttonRef.current?.getAttribute("aria-expanded") === "true";
          if (event.pointerType === "touch") lastTouchAt.current = Date.now();
        }}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (!openedByPointer.current) {
            setOpen(true);
            return;
          }
          openedByPointer.current = false;
          setOpen(!wasOpenOnPointer.current);
        }}
      >
        {children ?? entry.label}
      </button>
      {open
        ? createPortal(
            <div
              ref={tipRef}
              id={tipId}
              role="tooltip"
              className="pointer-events-none fixed z-[80] max-w-[16.5rem] rounded-xl border border-gold/35 bg-ink px-3.5 py-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
              style={{ top: 0, left: 0, visibility: "hidden" }}
            >
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                {entry.label}
              </span>
              <span className="mt-1 block text-[13px] leading-snug text-ivory-dim">
                {entry.meaning}
              </span>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

export function VedicText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let cursor = 0;
  let index = 0;

  while (cursor < text.length) {
    let best: { at: number; length: number; key: VedicTermKey; raw: string } | null =
      null;
    const slice = text.slice(cursor);
    for (const matcher of vedicMatchers) {
      const found = new RegExp(matcher.source, "i").exec(slice);
      if (!found || found.index === undefined) continue;
      const at = cursor + found.index;
      if (
        !best ||
        at < best.at ||
        (at === best.at && found[0].length > best.length)
      ) {
        best = { at, length: found[0].length, key: matcher.key, raw: found[0] };
      }
    }
    if (!best) {
      parts.push(text.slice(cursor));
      break;
    }
    if (best.at > cursor) parts.push(text.slice(cursor, best.at));
    parts.push(
      <VedicTerm key={`${best.key}-${index}`} name={best.key}>
        {best.raw}
      </VedicTerm>,
    );
    index += 1;
    cursor = best.at + best.length;
  }

  return <>{parts}</>;
}
