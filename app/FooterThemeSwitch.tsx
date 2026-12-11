"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "./gsap";
import { applyDocumentTheme, readThemePreference, THEME_STORAGE_KEY, type Theme } from "./theme-preference";

/** Footer-only control; the slash is portalled outside the sticky footer. */
export default function FooterThemeSwitch() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);
  const pending = useRef<Theme | null>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  useEffect(() => {
    setTheme(readThemePreference()); setMounted(true);
    const sync = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
      const next = readThemePreference(); applyDocumentTheme(next); setTheme(next);
    };
    const finishWhenHidden = () => { if (document.hidden && pending.current) animation.current?.progress(1); };
    document.addEventListener("visibilitychange", finishWhenHidden);
    window.addEventListener("storage", sync);
    return () => {
      animation.current?.kill();
      if (pending.current) applyDocumentTheme(pending.current);
      document.removeEventListener("visibilitychange", finishWhenHidden);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const toggle = () => {
    if (animation.current?.isActive() || !overlay.current) return;
    const next: Theme = theme === "light" ? "dark" : "light";
    pending.current = next;
    try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch {}
    const node = overlay.current;
    const panel = node.querySelector(".theme-katana-panel");
    const blade = node.querySelector(".theme-katana-blade");
    node.style.setProperty("--katana-target", next === "dark" ? "#0c0c0c" : "#fff");
    animation.current = gsap.timeline({ onComplete: () => { pending.current = null; gsap.set(node, { autoAlpha: 0 }); } })
      .set(node, { autoAlpha: 1 })
      .fromTo(panel, { clipPath: "polygon(0 0,100% 0,100% -70%,0 -5%)" }, { clipPath: "polygon(0 0,100% 0,100% 105%,0 170%)", duration: .32, ease: "power3.in" })
      .fromTo(blade, { y: "-80vh", scaleX: .2, opacity: 0 }, { y: "80vh", scaleX: 1, opacity: 1, duration: .42, ease: "power2.inOut" }, 0)
      .call(() => {
        applyDocumentTheme(next); setTheme(next);
      }, [], .32)
      .to(panel, { clipPath: "polygon(0 170%,100% 105%,100% 105%,0 170%)", duration: .3, ease: "power3.out" }, .34)
      .to(blade, { opacity: 0, duration: .15 }, .42);
  };
  return <>
    <div className="footer-theme-control"><span>Choose your atmosphere</span>
      <button className="footer-theme-switch" type="button" role="switch" aria-label="Dark theme" aria-checked={theme === "dark"} onClick={toggle} disabled={!mounted}>
        <span className="theme-switch-thumb" aria-hidden="true"/><span>☀ Light</span><span>☾ Dark</span>
      </button>
    </div>
    {mounted && createPortal(<div ref={overlay} className="theme-katana" aria-hidden="true"><div className="theme-katana-panel"/><div className="theme-katana-blade"/></div>, document.body)}
  </>;
}
