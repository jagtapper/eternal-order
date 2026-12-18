"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export function EssayDrawer({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-5 inline-flex items-center border-b border-gold/50 pb-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-gold transition-colors duration-500 hover:border-ivory hover:text-ivory"
      >
        Read essay
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="essay-drawer m-auto w-[min(44rem,calc(100%-1.5rem))] max-h-[min(86dvh,52rem)] overflow-y-auto rounded-[1.25rem] border border-ivory/12 bg-[#14100c] p-0 text-ivory shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          const dialog = dialogRef.current;
          if (!dialog) return;
          const rect = dialog.getBoundingClientRect();
          const inside =
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom;
          if (!inside) dialog.close();
        }}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-ivory/10 bg-[#14100c]/95 px-6 py-4 backdrop-blur-md md:px-8">
          <p
            id={titleId}
            className="font-display text-xl leading-tight tracking-tight text-ivory"
          >
            {title}
          </p>
          <form method="dialog">
            <button
              type="submit"
              className="rounded-full border border-ivory/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-dim transition-colors duration-500 hover:border-gold/50 hover:text-ivory"
            >
              Close
            </button>
          </form>
        </div>
        <div
          className="prose-scout px-6 py-7 md:px-8 md:py-9"
          onClick={(event) => {
            const anchor = (event.target as HTMLElement).closest("a");
            if (anchor) dialogRef.current?.close();
          }}
        >
          {children}
        </div>
      </dialog>
    </>
  );
}
