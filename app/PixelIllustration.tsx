"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "./gsap";
import { createDrawing, isGreeting, type Drawing } from "./pixel-art";
import "./pixel-illustration.css";

/** Build only drawings near the viewport. Lenis already drives ScrollTrigger. */
export default function PixelIllustration({ name }: { name: Drawing }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const greeting = isGreeting(name);
    let scene: gsap.Context | undefined;
    let disposed = false;
    let observer: IntersectionObserver | undefined;

    function mount(node: HTMLCanvasElement) {
      const ctx = node.getContext("2d");
      if (!ctx) return;
      scene = gsap.context(() => {
        const draw = () => {
          if (!document.hidden) picture.paint(ctx);
        };
        const picture = createDrawing(name, draw);
        const { assemble, release } = picture;
        const resize = () => {
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          node.width = Math.round(node.clientWidth * dpr);
          node.height = Math.round(node.clientHeight * dpr);
          draw();
        };
        const size = new ResizeObserver(resize);
        size.observe(node);
        document.addEventListener("visibilitychange", draw);
        node.addEventListener("contextrestored", resize);

        if (greeting) assemble.play();
        else ScrollTrigger.create({
          trigger: node, animation: assemble, start: "top 98%", end: "center 64%", scrub: .24,
        });
        // A separate exit keeps the drawing intact at the section's anchor.
        ScrollTrigger.create({
          trigger: node, animation: release, scrub: .19,
          start: greeting ? 0 : () => "center " + Math.min(154, window.innerHeight * .4) + "px",
          end: "center 58px",
        });
        resize();
        return () => {
          size.disconnect();
          document.removeEventListener("visibilitychange", draw);
          node.removeEventListener("contextrestored", resize);
        };
      }, node);
    }

    if (greeting || typeof IntersectionObserver === "undefined") mount(canvas);
    else {
      observer = new IntersectionObserver(([entry]) => {
        if (disposed || !entry.isIntersecting || scene) return;
        observer?.disconnect();
        mount(canvas);
      }, { rootMargin: "280px 0px" });
      observer.observe(canvas);
    }
    return () => {
      disposed = true;
      observer?.disconnect();
      scene?.revert();
    };
  }, [name]);

  return <canvas ref={ref} width={1} height={1} className="pixel-art" data-illustration={name} aria-hidden="true" />;
}
