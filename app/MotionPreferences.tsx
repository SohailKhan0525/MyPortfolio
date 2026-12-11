"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const MotionPreferences = createContext({ reduced: false, ready: false });
export const usePortfolioMotion = () => useContext(MotionPreferences);

export default function PortfolioMotionProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const reduced = false;

  useEffect(() => {
    // The removed navbar control must not leave a visitor permanently paused.
    try { localStorage.removeItem("portfolio-motion"); } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduced" : "full";
  }, [reduced]);

  const value = useMemo(() => ({ reduced, ready }), [reduced, ready]);

  return <MotionPreferences.Provider value={value}>
    {children}
  </MotionPreferences.Provider>;
}
