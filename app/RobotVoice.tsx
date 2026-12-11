"use client";

import { useEffect, useRef, useState } from "react";

const clips = [
  { src: "/sounds/robot/hello-v2.mp3", text: "Hi! I’m Zaheer." },
];
const MUTE_KEY = "portfolio-robot-muted";

/** One audio element, one immediate, once-per-visit greeting. Native autoplay policy is respected. */
export default function RobotVoice() {
  const audio = useRef<HTMLAudioElement>(null);
  const controls = useRef({ toggle: () => {} });
  const [muted, setMuted] = useState(false);
  const [status, setStatus] = useState("ready");
  const [caption, setCaption] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const player = audio.current;
    if (!player) return;
    let disposed = false, busy = false, mutedNow = false, started = false;
    let current = -1;
    let generation = 0;
    const done = [false];
    const hero = document.getElementById("intro");
    const heroBounds = hero?.getBoundingClientRect();
    let heroVisible = Boolean(heroBounds && heroBounds.bottom > window.innerHeight * .35 && heroBounds.top < window.innerHeight * .65);
    let menuIsOpen = false;
    try { mutedNow = localStorage.getItem(MUTE_KEY) === "true"; } catch {}
    setMuted(mutedNow);
    player.volume = .75;

    const stop = () => {
      generation++;
      player.pause();
      busy = false;
      setCaption("");
      document.documentElement.removeAttribute("data-robot-speaking");
    };
    const play = (index: number) => {
      if (disposed || mutedNow || document.hidden || busy) return;
      busy = true; started = false; current = index;
      const attempt = ++generation;
      if (!player.src.endsWith(clips[index].src)) player.src = clips[index].src;
      player.currentTime = 0;
      setStatus("loading");
      player.play().then(() => {
        if (disposed || attempt !== generation) return;
        started = true;
        setStatus("speaking"); setCaption(clips[index].text);
        document.documentElement.dataset.robotSpeaking = "true";
      }).catch((error: unknown) => {
        if (disposed || attempt !== generation) return;
        busy = false;
        setStatus(error instanceof DOMException && error.name === "NotAllowedError" ? "blocked" : "error");
        setCaption("");
      });
    };
    const check = () => {
      if (disposed || mutedNow || document.hidden || busy || menuIsOpen) return;
      if (!done[0] && heroVisible) play(0);
    };
    const ended = () => {
      if (current >= 0) done[current] = true;
      busy = false; started = false;
      setCaption(""); setStatus("ready");
      document.documentElement.removeAttribute("data-robot-speaking");
      check();
    };
    const gesture = (event: Event) => {
      if (event instanceof KeyboardEvent && (event.repeat || event.key === "Escape" || event.metaKey || event.ctrlKey || event.altKey)) return;
      if (event.target instanceof Element && event.target.closest(".robot-voice")) return;
      check();
    };
    const visibility = () => {
      if (document.hidden) {
        // An interrupted line is not replayed unexpectedly on tab return.
        if (started && current >= 0) done[current] = true;
        stop(); setStatus("ready");
      } else { check(); }
    };
    const menu = (event: Event) => {
      menuIsOpen = Boolean((event as CustomEvent<{open: boolean}>).detail?.open);
      setMenuOpen(menuIsOpen);
      if (!menuIsOpen) check();
    };
    const heroObserver = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      if (!heroVisible && busy && current === 0) {
        if (started) done[0] = true;
        stop(); setStatus("ready");
      }
      if (heroVisible) check();
    }, { rootMargin: "-35% 0px -35% 0px", threshold: 0 });
    if (hero) heroObserver.observe(hero);
    controls.current = {
      toggle: () => {
        mutedNow = !mutedNow; setMuted(mutedNow);
        try { localStorage.setItem(MUTE_KEY, String(mutedNow)); } catch {}
        if (mutedNow) { if (started && current >= 0) done[current] = true; stop(); setStatus("ready"); }
        else { check(); }
      },
    };
    player.addEventListener("ended", ended);
    document.addEventListener("click", gesture);
    document.addEventListener("keydown", gesture);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("portfolio:menu-state", menu);
    check();
    return () => {
      disposed = true; generation++; heroObserver.disconnect();
      player.pause(); player.removeAttribute("src"); player.load();
      document.documentElement.removeAttribute("data-robot-speaking");
      player.removeEventListener("ended", ended);
      document.removeEventListener("click", gesture); document.removeEventListener("keydown", gesture);
      document.removeEventListener("visibilitychange", visibility); window.removeEventListener("portfolio:menu-state", menu);
      controls.current = { toggle: () => {} };
    };
  }, []);

  return <aside className="robot-voice" aria-label="Robot voice controls" hidden={menuOpen || (!caption && !muted)} data-voice-status={muted ? "muted" : status}>
    <audio ref={audio} src="/sounds/robot/hello-v2.mp3" preload="auto" aria-hidden="true" />
    {caption && <p className="robot-voice-caption" aria-live="polite"><span>AI ROBOT</span>{caption}</p>}
    <div className="robot-voice-actions">
      <button type="button" onClick={() => controls.current.toggle()} aria-pressed={!muted} aria-label={muted ? "Unmute robot voice" : "Mute robot voice"}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z" />{muted ? <path d="m16 9 5 6m0-6-5 6"/> : <><path d="M15 8q5 4 0 8M18 5q8 7 0 14"/></>}</svg>
        {muted ? "Voice off" : "Robot voice"}
      </button>

    </div>
  </aside>;
}
