"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "./gsap";

export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const root = ref.current;
    if (!root) return;
    const top = root.querySelectorAll(".resume-top, .not-found > *");
    if (top.length) gsap.fromTo(top, { y: 32, opacity: .28 }, {
      y: 0, opacity: 1, duration: 1.05, stagger: .08, ease: "expo.out", clearProps: "transform,opacity",
    });
    root.querySelectorAll(".resume-section").forEach(section => {
      gsap.fromTo(section.children, { y: 20, opacity: .4 }, {
        y: 0, opacity: 1, duration: .8, stagger: .08, ease: "expo.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: section, start: "top 95%", once: true },
      });
    });
  }, { scope: ref });
  return <div ref={ref} className="page-transition">{children}</div>;
}
