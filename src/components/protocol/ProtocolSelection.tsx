"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ProtocolId } from "@/data/protocols";

type ProtocolSelectionValue = {
  activeId: ProtocolId | null;
  setActiveId: (id: ProtocolId) => void;
};

const ProtocolSelectionContext = createContext<ProtocolSelectionValue | null>(
  null,
);

export function ProtocolSelectionProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<ProtocolId | null>(null);
  const value = useMemo(() => ({ activeId, setActiveId }), [activeId]);
  return (
    <ProtocolSelectionContext.Provider value={value}>
      {children}
    </ProtocolSelectionContext.Provider>
  );
}

export function useProtocolSelection() {
  return useContext(ProtocolSelectionContext);
}
