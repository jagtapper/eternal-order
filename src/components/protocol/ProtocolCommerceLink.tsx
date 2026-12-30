"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { trackProtocolEvent } from "@/lib/protocolAnalytics";

export function ProtocolCommerceLink({
  href,
  children,
  event,
  params,
  className,
  rel = "noopener noreferrer",
  showArrow = false,
  id,
}: {
  href: string;
  children: ReactNode;
  event: string;
  params: Record<string, string | number>;
  className?: string;
  rel?: string;
  showArrow?: boolean;
  id?: string;
}) {
  return (
    <a
      id={id}
      href={href}
      target="_blank"
      rel={rel}
      className={className}
      onClick={() => trackProtocolEvent(event, params)}
    >
      {children}
      {showArrow ? (
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/10">
          <ArrowUpRight
            size={14}
            weight="light"
            className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-px motion-reduce:transition-none motion-reduce:group-hover:translate-none"
          />
        </span>
      ) : null}
    </a>
  );
}
