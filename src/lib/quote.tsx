"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type Lenis from "lenis";
import type { LoadId, ServiceId } from "./site";

type Quote = {
  load: LoadId;
  setLoad: (l: LoadId) => void;
  cats: ServiceId[];
  toggleCat: (c: ServiceId) => void;
  addCat: (c: ServiceId) => void;
};

const Ctx = createContext<Quote | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [load, setLoad] = useState<LoadId>("quarter");
  const [cats, setCats] = useState<ServiceId[]>([]);
  const toggleCat = useCallback((c: ServiceId) => setCats((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c])), []);
  const addCat = useCallback((c: ServiceId) => setCats((p) => (p.includes(c) ? p : [...p, c])), []);
  const value = useMemo(() => ({ load, setLoad, cats, toggleCat, addCat }), [load, cats, toggleCat, addCat]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useQuote() {
  const q = useContext(Ctx);
  if (!q) throw new Error("useQuote outside QuoteProvider");
  return q;
}

/** Scroll to a section id, through Lenis when it's running. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: -76, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}
