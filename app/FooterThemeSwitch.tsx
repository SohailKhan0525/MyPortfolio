"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SpeakerHigh, SpeakerSlash, Sun, Moon } from "@phosphor-icons/react";
import { gsap } from "./gsap";
import { applyDocumentTheme, readThemePreference, THEME_STORAGE_KEY, type Theme } from "./theme-preference";

const SOUND_KEY = "portfolio-effects-muted";

/** A restrained steel blade cuts first; the actual page then reveals along that cut. */
export default function FooterThemeSwitch() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);
  const sound = useRef<HTMLAudioElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const pending = useRef<Theme | null>(null);
  const pageTransition = useRef<{ skipTransition: () => void } | null>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  useEffect(() => {
    setTheme(readThemePreference()); setMounted(true);
    try { setSoundMuted(localStorage.getItem(SOUND_KEY) === "true"); } catch {}
    const sync = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
      const next = readThemePreference(); applyDocumentTheme(next); setTheme(next);
    };
    const finishWhenHidden = () => {
      if (!document.hidden) return;
      pageTransition.current?.skipTransition();
      if (pending.current) animation.current?.progress(1);
      sound.current?.pause();
    };
    document.addEventListener("visibilitychange", finishWhenHidden);
    window.addEventListener("storage", sync);
    const player = sound.current;
    return () => {
      animation.current?.kill(); pageTransition.current?.skipTransition(); player?.pause();
      if (pending.current) applyDocumentTheme(pending.current);
      document.removeEventListener("visibilitychange", finishWhenHidden);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const toggle = () => {
    if (pending.current || !overlay.current) return;
    const next: Theme = theme === "light" ? "dark" : "light";
    pending.current = next;
    try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch {}
    if (!soundMuted && sound.current) {
      sound.current.currentTime = 0; sound.current.volume = .55;
      void sound.current.play().catch(() => {});
    }
    const node = overlay.current;
    const panels = node.querySelectorAll(".katana-shutter");
    const sword = node.querySelector(".katana-sword");
    const trail = node.querySelector(".katana-trail");
    const sparks = node.querySelectorAll(".katana-spark");
    node.style.setProperty("--katana-old", theme === "dark" ? "#0c0c0c" : "#fff");
    const apply = () => { applyDocumentTheme(next); setTheme(next); };
    const finish = () => { pending.current = null; pageTransition.current = null; gsap.set(node, { autoAlpha: 0 }); };
    const reveal = () => {
      if (!document.startViewTransition || document.hidden) {
        // Older browsers keep a covered swap with the same diagonal opening.
        gsap.set(panels, { opacity: 1 }); apply();
        animation.current = gsap.timeline({ onComplete: finish })
          .to(panels[0], { yPercent: -105, duration: .85, ease: "power3.inOut" }, 0)
          .to(panels[1], { yPercent: 105, duration: .85, ease: "power3.inOut" }, 0)
          .to(trail, { opacity: 0, duration: .3 }, .15);
        if (document.hidden) animation.current.progress(1);
        return;
      }
      // Capture real page pixels, not two blank sheets. The new theme grows
      // out of the exact diagonal left by the blade, in both directions.
      gsap.set(node, { autoAlpha: 0 });
      const transition = document.startViewTransition(apply);
      pageTransition.current = transition;
      void transition.ready.then(() => {
        document.documentElement.animate([
          { clipPath: "polygon(0 72%,100% 28%,100% 28%,0 72%)" },
          { clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)" },
        ], { duration: 900, easing: "cubic-bezier(.65,0,.25,1)", fill: "both", pseudoElement: "::view-transition-new(root)" });
      }).catch(() => {});
      void transition.finished.finally(finish).catch(() => {});
    };
    // The trail angle is derived from viewport geometry so it meets the
    // page's 72% / 28% diagonal on phones as well as wide screens.
    const angle = Math.atan2(-window.innerHeight * .44, window.innerWidth) * 180 / Math.PI;
    animation.current = gsap.timeline()
      .set(node, { autoAlpha: 1 })
      .set(panels, { xPercent: 0, yPercent: 0, opacity: 0 })
      .set(trail, { rotation: angle, scaleX: 0, opacity: 0 })
      .set(sparks, { scale: 0, opacity: 0 })
      .fromTo(sword, { xPercent: -24, yPercent: 70, rotation: angle - 16, opacity: 0 },
        { xPercent: -8, yPercent: 15, rotation: angle - 7, opacity: 1, duration: .2, ease: "power2.out" }, 0)
      .to(sword, { xPercent: 62, yPercent: -90, rotation: angle + 8, opacity: 0, duration: .26, ease: "power3.in" }, .2)
      .to(trail, { scaleX: 1, opacity: 1, duration: .19, ease: "power2.in" }, .23)
      .to(sparks, { scale: 1, opacity: .8, duration: .08, stagger: .015 }, .32)
      .to(sparks, { scale: 1.7, opacity: 0, duration: .12 }, .4)
      .call(reveal, [], .52);

  };
  const toggleSound = () => {
    const next = !soundMuted; setSoundMuted(next);
    if (next) sound.current?.pause();
    try { localStorage.setItem(SOUND_KEY, String(next)); } catch {}
  };
  return <>
    <audio ref={sound} src="/sounds/katana.wav" preload="auto" aria-hidden="true" />
    <div className="footer-theme-control"><span>Choose your atmosphere</span>
      <div className="footer-theme-actions">
        <button className="theme-sound-button" type="button" aria-label={soundMuted ? "Enable katana sound" : "Mute katana sound"} aria-pressed={!soundMuted} onClick={toggleSound}>{soundMuted ? <SpeakerSlash size={19}/> : <SpeakerHigh size={19}/>}</button>
        <button className="footer-theme-switch" type="button" role="switch" aria-label="Dark theme" aria-checked={theme === "dark"} onClick={toggle} disabled={!mounted}>
          <span className="theme-switch-thumb" aria-hidden="true"/><span><Sun size={15}/> Light</span><span><Moon size={15}/> Dark</span>
        </button>
      </div>
    </div>
    {mounted && createPortal(<div ref={overlay} className="theme-katana" aria-hidden="true">
      <div className="katana-shutter katana-shutter-top"/><div className="katana-shutter katana-shutter-bottom"/>
      <div className="katana-trail"/>
      <div className="katana-sword-wrap"><svg className="katana-sword" viewBox="0 0 1000 180" fill="none">
        <defs><linearGradient id="katana-steel" x1="500" y1="70" x2="500" y2="105" gradientUnits="userSpaceOnUse"><stop stopColor="#65717f"/><stop offset=".3" stopColor="#e2e8ed"/><stop offset=".48" stopColor="#fff"/><stop offset=".55" stopColor="#82909d"/><stop offset="1" stopColor="#eef3f7"/></linearGradient></defs>
        <path d="M240 82C475 84 755 77 937 55L970 47 946 67C736 98 473 103 240 101Z" fill="url(#katana-steel)" stroke="#687582" strokeWidth=".7"/>
        <path d="M244 100C492 102 756 96 946 66" stroke="white" strokeWidth="1.4"/>
        <path d="M245 89C489 91 751 85 930 62" stroke="#536170" strokeOpacity=".55" strokeWidth=".8"/>
        <path d="m936 56 10 11" stroke="#98a4af" strokeWidth=".8"/>
        <rect x="65" y="80" width="163" height="23" rx="4" fill="#121519" stroke="#69717a" strokeWidth="1"/>
        {[78,98,118,138,158,178,198,218].map(x=><g key={x}><path d={`m${x} 81 9 10-9 11-9-11Z`} fill="#43494e"/><path d={`m${x-9} 81 18 21m-18 0 18-21`} stroke="#080a0c" strokeWidth="3"/></g>)}
        <rect x="61" y="80" width="7" height="23" rx="2" fill="#8a7954"/>
        <ellipse cx="232" cy="91" rx="5" ry="25" fill="#302e29" stroke="#aa9571" strokeWidth="1.2"/>
        <ellipse cx="232" cy="91" rx="2" ry="19" stroke="#c4b18c" strokeWidth=".6"/>
        <path d="M237 82h16v19h-16z" fill="#ab9670" stroke="#62563f" strokeWidth=".6"/>

      </svg></div>
      {[0,1,2].map(i=><i key={i} className={`katana-spark katana-spark-${i}`}/>)}
    </div>, document.body)}
  </>;
}
