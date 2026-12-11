"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SpeakerHigh, SpeakerSlash, Sun, Moon } from "@phosphor-icons/react";
import { gsap } from "./gsap";
import { applyDocumentTheme, readThemePreference, THEME_STORAGE_KEY, type Theme } from "./theme-preference";

const SOUND_KEY = "portfolio-effects-muted";

/** One visible sword cut; two old-theme panels separate to reveal the new page. */
export default function FooterThemeSwitch() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);
  const sound = useRef<HTMLAudioElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const pending = useRef<Theme | null>(null);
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
      if (pending.current) animation.current?.progress(1);
      sound.current?.pause();
    };
    document.addEventListener("visibilitychange", finishWhenHidden);
    window.addEventListener("storage", sync);
    const player = sound.current;
    return () => {
      animation.current?.kill(); player?.pause();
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
    animation.current = gsap.timeline({ onComplete: () => { pending.current = null; gsap.set(node, { autoAlpha: 0 }); } })
      .set(node, { autoAlpha: 1 })
      .set(panels, { xPercent: 0, yPercent: 0, opacity: 0 })
      .set(trail, { scaleX: 0, opacity: 0 })
      .set(sparks, { scale: 0, opacity: 0 })
      .fromTo(sword, { xPercent: -85, yPercent: 110, rotation: -48, opacity: 0 },
        { xPercent: 0, yPercent: 0, rotation: -24, opacity: 1, duration: .34, ease: "power3.out" }, 0)
      .to(panels, { opacity: 1, duration: .08 }, .22)
      .to(trail, { scaleX: 1, opacity: 1, duration: .18, ease: "power4.out" }, .27)
      .to(sparks, { scale: 1, opacity: 1, duration: .12, stagger: .015 }, .3)
      .call(() => { applyDocumentTheme(next); setTheme(next); }, [], .4)
      .to(sword, { xPercent: 100, yPercent: -100, rotation: -12, opacity: 0, duration: .4, ease: "power2.in" }, .42)
      .to(panels[0], { xPercent: -12, yPercent: -105, duration: .58, ease: "power3.inOut" }, .42)
      .to(panels[1], { xPercent: 12, yPercent: 105, duration: .58, ease: "power3.inOut" }, .42)
      .to(trail, { opacity: 0, duration: .4 }, .52)
      .to(sparks, { scale: 1.6, opacity: 0, duration: .3 }, .45);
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
        <defs><linearGradient id="katana-steel" x1="520" y1="55" x2="520" y2="104" gradientUnits="userSpaceOnUse"><stop stopColor="#3269ce"/><stop offset=".28" stopColor="white"/><stop offset=".55" stopColor="#a7b8ce"/><stop offset=".65" stopColor="white"/><stop offset="1" stopColor="#3269ce"/></linearGradient></defs>
        <path d="M213 78C440 84 728 87 941 35L981 23 955 61C742 123 455 110 213 104Z" fill="url(#katana-steel)" stroke="#3269ce" strokeWidth="2"/>
        <path d="M220 99C500 110 768 107 952 55" stroke="white" strokeWidth="3"/>
        <path d="M240 88C465 95 744 94 912 55" stroke="#0c0c0c" strokeOpacity=".3" strokeWidth="1"/>
        <path d="m932 39 23 22" stroke="#3269ce" strokeWidth="2"/>
        <rect x="42" y="77" width="159" height="29" rx="10" fill="#0c0c0c" stroke="#e1b52b" strokeWidth="2"/>
        {[60,84,108,132,156,180].map(x=><path key={x} d={`m${x} 78 13 13-13 14-13-14Z`} fill="#3269ce" stroke="#0c0c0c" strokeWidth="3"/>)}
        <rect x="30" y="76" width="15" height="31" rx="5" fill="#e1b52b" stroke="#0c0c0c" strokeWidth="2"/>
        <ellipse cx="205" cy="91" rx="11" ry="39" fill="#e1b52b" stroke="#0c0c0c" strokeWidth="3"/>
        <ellipse cx="205" cy="91" rx="5" ry="27" stroke="#fff" strokeWidth="1"/>
        <path d="M215 77h20v29h-20z" fill="#e1b52b" stroke="#0c0c0c" strokeWidth="2"/>
      </svg></div>
      {[0,1,2].map(i=><i key={i} className={`katana-spark katana-spark-${i}`}/>)}
    </div>, document.body)}
  </>;
}
