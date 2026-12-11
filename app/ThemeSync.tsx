"use client";

import { useEffect } from "react";
import { applyDocumentTheme, readThemePreference, THEME_STORAGE_KEY } from "./theme-preference";

/** Keep secondary routes and restored tabs aligned with the footer preference. */
export default function ThemeSync() {
  useEffect(() => {
    const sync = () => applyDocumentTheme(readThemePreference());
    const storage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY || event.key === null) sync();
    };
    window.addEventListener("storage", storage);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("storage", storage);
      window.removeEventListener("pageshow", sync);
    };
  }, []);
  return null;
}
