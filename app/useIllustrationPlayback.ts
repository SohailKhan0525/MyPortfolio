"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "./gsap";
import { usePortfolioMotion } from "./MotionPreferences";

/** Each drawing owns its timeline, including the quiet interval between loops.
 * Suspend it in place off screen, with no React updates on scroll or tab changes. */
export function useIllustrationTimeline<T extends Element>(
  target: RefObject<T | null>,
  create: (node: T) => gsap.core.Timeline,
  subjectKey = 0,
) {
  const { ready, reduced } = usePortfolioMotion();
  useGSAP(() => {
    const node = target.current;
    if (!ready || reduced || !node) return;
    const timeline = create(node);
    let disposed = false;
    let inView = typeof IntersectionObserver === "undefined";
    const sync = () => {
      timeline.paused(!inView || document.visibilityState === "hidden");
    };
    const observer = inView ? null : new IntersectionObserver(entries => {
      if (disposed) return;
      inView = entries[entries.length - 1].isIntersecting;
      sync();
    });
    observer?.observe(node);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      disposed = true;
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, { scope: target, dependencies: [ready, reduced, subjectKey, create], revertOnUpdate: true });
}
