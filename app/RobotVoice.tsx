"use client";

import { useEffect, useRef, useState } from "react";

const clips = [
  { src: "/sounds/robot/hello-v2.mp3", text: "Hi! I’m Zaheer." },
  { src: "/sounds/robot/still-here-v2.mp3", text: "Hahahaha… Looks like you like my portfolio. And by the way, I’m AI! Hahahaha…" },
];
const FOLLOW_UP_MS = 50_000;
const MUTE_KEY = "portfolio-robot-muted";

/** One audio element, two once-per-visit cues. Native autoplay policy is respected. */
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
    let current = -1, elapsed = 0, visibleSince = document.hidden ? 0 : performance.now();
    let timer: ReturnType<typeof setTimeout> | undefined;
    let generation = 0;
    const done = [false, false];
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
        if (index === 1) done[0] = true;
        setStatus("speaking"); setCaption(clips[index].text);
        document.documentElement.dataset.robotSpeaking = "true";
      }).catch((error: unknown) => {
        if (disposed || attempt !== generation) return;
        busy = false;
        setStatus(error instanceof DOMException && error.name === "NotAllowedError" ? "blocked" : "error");
        setCaption("");
      });
    };
    const totalTime = () => elapsed + (visibleSince ? performance.now() - visibleSince : 0);
    const check = () => {
      if (disposed || mutedNow || document.hidden || busy || menuIsOpen) return;
      if (!done[0] && heroVisible) play(0);
      else if (!done[1] && totalTime() >= FOLLOW_UP_MS) play(1);
    };
    const armTimer = () => {
      clearTimeout(timer);
      if (!document.hidden && !done[1]) timer = setTimeout(check, Math.max(0, FOLLOW_UP_MS - totalTime()));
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
        if (visibleSince) elapsed += performance.now() - visibleSince;
        visibleSince = 0; clearTimeout(timer);
        // An interrupted line is not replayed unexpectedly on tab return.
        if (started && current >= 0) done[current] = true;
        stop(); setStatus("ready");
      } else { visibleSince = performance.now(); armTimer(); check(); }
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
        else { check(); armTimer(); }
      },
    };
    player.addEventListener("ended", ended);
    document.addEventListener("click", gesture);
    document.addEventListener("keydown", gesture);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("portfolio:menu-state", menu);
    armTimer(); check();
    return () => {
      disposed = true; generation++; clearTimeout(timer); heroObserver.disconnect();
      player.pause(); player.removeAttribute("src"); player.load();
      document.documentElement.removeAttribute("data-robot-speaking");
      player.removeEventListener("ended", ended);
      document.removeEventListener("click", gesture); document.removeEventListener("keydown", gesture);
      document.removeEventListener("visibilitychange", visibility); window.removeEventListener("portfolio:menu-state", menu);
      controls.current = { toggle: () => {} };
    };
  }, []);

  return <aside className="robot-voice" aria-label="Robot voice controls" hidden={menuOpen || (!caption && !muted)} data-voice-status={muted ? "muted" : status}>
    <audio ref={audio} preload="none" aria-hidden="true" />
    {caption && <p className="robot-voice-caption" aria-live="polite"><span>AI ROBOT</span>{caption}</p>}
    <div className="robot-voice-actions">
      <button type="button" onClick={() => controls.current.toggle()} aria-pressed={!muted} aria-label={muted ? "Unmute robot voice" : "Mute robot voice"}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z" />{muted ? <path d="m16 9 5 6m0-6-5 6"/> : <><path d="M15 8q5 4 0 8M18 5q8 7 0 14"/></>}</svg>
        {muted ? "Voice off" : "Robot voice"}
      </button>

    </div>
  </aside>;
}
