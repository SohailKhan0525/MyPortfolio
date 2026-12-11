"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
const MotionPreferences = createContext({ reduced: false, ready: false });
export const usePortfolioMotion = () => useContext(MotionPreferences);
// Full motion is an explicit product decision requested by the portfolio owner.
export default function PortfolioMotionProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { localStorage.removeItem("portfolio-motion"); } catch {}
    document.documentElement.dataset.motion = "full";
    setReady(true);
  }, []);
  return <MotionPreferences.Provider value={{ reduced: false, ready }}>{children}</MotionPreferences.Provider>;
}
