"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "./gsap";
import { playContent } from "./content-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const reader = ref.current?.querySelector<HTMLElement>("[data-reader]");
    if (!reader) return;
    const dispose = playContent(reader);
    const layers = reader.querySelectorAll(".reader-layer");
    // Seat the shadow first, then the silhouette, details and three glints.
    gsap.timeline({ defaults: { ease: "power3.out", duration: .68 } })
      .from(layers[0], { scaleX: .35, opacity: 0, transformOrigin: "50% 50%" }, 0)
      .from([layers[1], layers[2]], { y: -6, opacity: 0, stagger: .09 }, .04)
      .from(Array.from(layers).slice(3), {
        scale: .16, rotation: -15, opacity: 0, stagger: .075,
        ease: "back.out(1.8)", transformOrigin: "50% 50%",
      }, .24);
    const top = reader.querySelector(".resume-top");
    if (top) {
      gsap.to(top.querySelector(".reader-art"), {
        yPercent: -18, rotation: -4, ease: "none",
        scrollTrigger: { trigger: top, start: "top top", end: "bottom top", scrub: .22 },
      });
    }

    const events = new AbortController();
    reader.querySelectorAll<HTMLElement>(".button, .text-button").forEach(button => {
      const icon = button.querySelector("svg");
      if (!icon) return;
      const print = button.tagName === "BUTTON";
      const hover = gsap.to(icon, {
        paused: true, x: print ? 0 : button.getAttribute("href") === "/" ? -5 : 3,
        y: print ? 3 : button.getAttribute("target") ? -3 : 0,
        scale: print ? 1.12 : 1.04, duration: .36, ease: "power3.out",
      });
      const { signal } = events;
      button.addEventListener("pointerenter", () => hover.play(), { signal });
      button.addEventListener("focus", () => hover.play(), { signal });
      button.addEventListener("pointerleave", () => hover.reverse(), { signal });
      button.addEventListener("blur", () => hover.reverse(), { signal });
    });
    return () => { events.abort(); dispose(); };
  }, { scope: ref });
  return <div ref={ref} className="page-transition">{children}</div>;
}
