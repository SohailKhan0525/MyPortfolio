"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap } from "./gsap";
import { createMagnet } from "./magnetic";

const controls = "a[href], button, summary, [role=button], [role=switch], [data-magnetic]";
const native = "textarea, input, select, [contenteditable], [data-native-cursor], :disabled, [aria-disabled=true]";

export default function PortfolioCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    const cursor = ref.current;
    if (!cursor) return;
    const media = gsap.matchMedia();
    media.add("(any-hover: hover) and (any-pointer: fine) and (forced-colors: none)", () => {
      const root = document.documentElement;
      const magnet = createMagnet();
      const ring = cursor.querySelector(".pointer-ring")!;
      const dot = cursor.querySelector(".pointer-dot")!;
      const arrow = cursor.querySelector("svg")!;
      const events = new AbortController();
      const options = { signal: events.signal, passive: true };
      const xTo = gsap.quickTo(cursor, "x", { duration: .19, ease: "power3.out" });
      const yTo = gsap.quickTo(cursor, "y", { duration: .19, ease: "power3.out" });
      let visible = false;
      let previous = "";
      let pressed = false;

      function style(state: string) {
        if (previous === state) return;
        previous = state;
        cursor!.dataset.state = state;
        const idle = state === "idle";
        const external = state === "external";
        const transition = { overwrite: true, ease: "expo.out", duration: .48 };
        gsap.to(ring, { scale: idle ? .45 : state === "press" ? .6 : external ? 1.18 : 1,
          opacity: idle ? .32 : .95, ...transition });
        gsap.to(dot, { scale: idle ? 1 : external ? 0 : .62, ...transition });
        gsap.to(arrow, { opacity: external ? 1 : 0, scale: external ? 1 : .4, ...transition });
      }
      function hide() {
        if (!visible) return;
        visible = false;
        pressed = false;
        delete root.dataset.pointer;
        cursor!.style.opacity = "0";
        magnet.release();
      }
      function follow(event: PointerEvent) {
        if (event.pointerType !== "mouse" || !(event.target instanceof Element) || event.target.closest(native)) {
          hide();
          return;
        }
        const x = event.clientX, y = event.clientY;
        if (!visible) {
          xTo(x, x);
          yTo(y, y);
          gsap.set(cursor, { x, y, opacity: 1 });
          root.dataset.pointer = "custom";
          visible = true;
        } else {
          xTo(x);
          yTo(y);
        }
        const control = event.target.closest<HTMLElement>(controls);
        const isExternal = control?.matches('a[target="_blank"], a[href^="mailto:"]');
        style(pressed ? "press" : isExternal ? "external" : control ? "hover" : "idle");
        magnet.point(control, x, y);
      }
      window.addEventListener("pointermove", follow, options);
      window.addEventListener("pointerover", follow, options);
      window.addEventListener("pointerdown", event => { pressed = true; follow(event); }, options);
      window.addEventListener("pointerup", event => { pressed = false; follow(event); }, options);
      window.addEventListener("pointercancel", hide, options);
      window.addEventListener("blur", hide, options);
      window.addEventListener("resize", hide, options);
      window.addEventListener("scroll", magnet.release, options);
      document.addEventListener("visibilitychange", hide, options);
      document.documentElement.addEventListener("pointerleave", hide, options);
      document.addEventListener("keydown", event => { if (event.key === "Tab") hide(); }, options);
      return () => {
        events.abort();
        hide();
        magnet.destroy();
        gsap.killTweensOf([cursor, ring, dot, arrow]);
      };
    });
    return () => media.revert();
  }, [pathname]);

  return <div ref={ref} className="portfolio-pointer" aria-hidden="true">
    <span className="pointer-ring" />
    <span className="pointer-dot" />
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M4 14 14 4M4 4h10v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>;
}
