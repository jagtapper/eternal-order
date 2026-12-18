"use client";

import { useCallback, type ReactNode } from "react";

export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.dataset.shown = "true";
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        node.dataset.shown = "true";
        observer.disconnect();
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] motion-safe:translate-y-6 motion-safe:opacity-0 motion-safe:data-[shown=true]:translate-y-0 motion-safe:data-[shown=true]:opacity-100 motion-reduce:transition-none ${className}`}
    >
      {children}
    </div>
  );
}
