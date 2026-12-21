"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  vedicGlossary,
  vedicMatchers,
  type VedicGlossaryId,
} from "@/data/vedicGlossary";

type Pos = { top: number; left: number };

export function VedicTerm({
  id,
  children,
}: {
  id: VedicGlossaryId;
  children?: ReactNode;
}) {
  const entry = vedicGlossary[id];
  const tipId = useId();
  const anchorRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<Pos>({ top: 0, left: 0 });
  const pinned = useRef(false);
  const openedByFocus = useRef(false);

  const place = useCallback(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    const width = Math.min(260, window.innerWidth - 24);
    let left = rect.left;
    if (left + width > window.innerWidth - 12) {
      left = window.innerWidth - width - 12;
    }
    if (left < 12) left = 12;
    const tipHeight = tipRef.current?.offsetHeight ?? 72;
    let top = rect.bottom + 8;
    if (top + tipHeight > window.innerHeight - 12) {
      top = Math.max(12, rect.top - tipHeight - 8);
    }
    setPos({ top, left });
  }, []);

  const show = useCallback(
    (pin: boolean) => {
      pinned.current = pin;
      setOpen(true);
      requestAnimationFrame(place);
    },
    [place],
  );

  const hide = useCallback(() => {
    pinned.current = false;
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    place();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") hide();
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (anchorRef.current?.contains(target)) return;
      if (tipRef.current?.contains(target)) return;
      hide();
    };
    const onReposition = () => place();
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("scroll", onReposition, true);
    window.addEventListener("resize", onReposition);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("scroll", onReposition, true);
      window.removeEventListener("resize", onReposition);
    };
  }, [open, hide, place]);

  return (
    <>
      <span
        ref={anchorRef}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-describedby={open ? tipId : undefined}
        className="vedic-term"
        onMouseEnter={() => {
          if (window.matchMedia("(hover: hover)").matches) show(false);
        }}
        onMouseLeave={() => {
          if (!pinned.current) hide();
        }}
        onFocus={() => {
          openedByFocus.current = true;
          show(true);
        }}
        onBlur={(event) => {
          if (tipRef.current?.contains(event.relatedTarget as Node)) return;
          openedByFocus.current = false;
          hide();
        }}
        onPointerDown={(event) => {
          event.stopPropagation();
        }}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          // A tap focuses first, which opens the tip. The click that follows
          // must not treat that as a second tap and close it again.
          if (openedByFocus.current) {
            openedByFocus.current = false;
            show(true);
            return;
          }
          if (open && pinned.current) hide();
          else show(true);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            event.stopPropagation();
            if (open && pinned.current) hide();
            else show(true);
          }
        }}
      >
        {children ?? entry.term}
      </span>
      {open
        ? createPortal(
            <span
              ref={tipRef}
              id={tipId}
              role="tooltip"
              className="vedic-tip"
              style={{ top: pos.top, left: pos.left }}
            >
              <span className="vedic-tip__term">{entry.term}</span>
              <span className="vedic-tip__meaning">{entry.meaning}</span>
            </span>,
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
    let best: { at: number; length: number; key: VedicGlossaryId; raw: string } | null =
      null;
    const slice = text.slice(cursor);
    for (const matcher of vedicMatchers) {
      const found = new RegExp(
        `(?<![\\p{L}\\p{M}])(?:${matcher.source})(?![\\p{L}\\p{M}])`,
        "iu",
      ).exec(slice);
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
      <VedicTerm key={`${best.key}-${index}`} id={best.key}>
        {best.raw}
      </VedicTerm>,
    );
    index += 1;
    cursor = best.at + best.length;
  }

  return <>{parts}</>;
}
