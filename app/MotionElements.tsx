"use client";
import { Fragment, useRef, type ReactNode, type ComponentPropsWithoutRef, type RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import { usePortfolioMotion } from "./MotionPreferences";
export const easeOut = "power3.out";

export function Reveal({ children, delay = 0, className = "", sequence = false, variant = "lift" }: {
  children: ReactNode; delay?: number; className?: string; sequence?: boolean; variant?: "lift" | "panel" | "slide";
}) {
  return <div className={`motion-reveal ${className}`} data-reveal data-reveal-delay={Math.min(delay, .12)} data-reveal-sequence={sequence || undefined} data-reveal-variant={variant}>
    {sequence ? children : <div className="motion-reveal-content">{children}</div>}
  </div>;
}

/** The server renders real words, including whitespace for selection and wrapping. */
export function HeadingWords({ children }: { children: string }) {
  return children.split(" ").map((word, index) =>
    <Fragment key={index}>{index > 0 && " "}<span className="word-window"><span data-word>{word}</span></span></Fragment>
  );
}

export function SectionTitle({ children }: { children: string }) {
  return <h2 className="section-title" aria-label={children}><HeadingWords>{children}</HeadingWords></h2>;
}

export function MotionSection({ children, ...props }: ComponentPropsWithoutRef<"section">) {
  const scope = useRef<HTMLElement>(null);
  useGSAP(() => {
    const section = scope.current;
    if (!section) return;
    const hero = section.id === "intro";
    const listeners = new AbortController();

    function enter(node: HTMLElement, timeline: gsap.core.Timeline) {
      node.dataset.motionState = "ready";
      timeline.eventCallback("onStart", () => { node.dataset.motionState = "entering"; });
      timeline.eventCallback("onComplete", () => { node.dataset.motionState = "settled"; });
      const settle = () => { timeline.progress(1).pause(); };
      node.addEventListener("focusin", settle, { signal: listeners.signal });
      if (node.contains(document.activeElement)) settle();
      else if (hero) timeline.play();
      else ScrollTrigger.create({
        trigger: node, start: "top 93%", end: "bottom top", once: true,
        onEnter: () => timeline.play(), onLeave: settle,
      });
    }

    for (const heading of section.querySelectorAll<HTMLElement>("h1,h2,h3")) {
      const words = heading.querySelectorAll("[data-word]");
      if (!words.length || heading.getBoundingClientRect().bottom < 0) continue;
      const timeline = gsap.timeline({ paused: true });
      timeline.fromTo(words, { yPercent: 116, opacity: .25 }, {
        yPercent: 0, opacity: 1, duration: hero ? 1.02 : .86,
        stagger: hero ? .075 : .048, ease: "expo.out", clearProps: "transform,opacity",
      }, hero ? .06 : 0);
      const face = heading.querySelector(".face-entrance");
      if (face) timeline.fromTo(face, { scale: .76, rotation: -10, y: 14, opacity: .3 }, {
        scale: 1, rotation: 0, y: 0, opacity: 1, duration: .94, ease: "back.out(1.35)", clearProps: "transform,opacity",
      }, .1);
      enter(heading, timeline);
    }

    // The outer wrapper is the trigger. Animated children never move its measurement.
    const groups = section.querySelectorAll<HTMLElement>("[data-reveal], .learning-stop, .ai-card");
    groups.forEach((node, index) => {
      if (node.getBoundingClientRect().bottom < 0) return;
      const panel = node.dataset.revealVariant === "panel";
      const slide = node.dataset.revealVariant === "slide";
      const sequence = node.hasAttribute("data-reveal-sequence");
      const targets = sequence ? Array.from(node.children).filter(child => !child.matches("h1,h2,h3")) :
        [node.querySelector(":scope > .motion-reveal-content, :scope > .learning-copy, :scope > .ai-card-shell") ?? node];
      if (targets.length === 0) return;
      const timeline = gsap.timeline({ paused: true });
      const delay = hero ? [0, .24, .34][index] ?? 0 : Number(node.dataset.revealDelay || 0);
      // Stacked AI cards already own their scale, so use just y and opacity here.
      const scale = panel && !sequence;
      timeline.fromTo(targets, {
        y: panel ? 32 : 22, opacity: .24, ...(slide && { x: -12 }), ...(scale && { scale: .97 }),
      }, {
        y: 0, opacity: 1, ...(slide && { x: 0 }), ...(scale && { scale: 1 }),
        duration: panel ? .98 : .79, ease: "expo.out", stagger: sequence ? .064 : 0,
        clearProps: node.matches(".ai-card") ? "opacity" : "transform,opacity",
      }, delay);
      enter(node, timeline);
    });
    return () => listeners.abort();
  }, { scope });
  return <section {...props} ref={scope}>{children}</section>;
}

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="section-heading"><SectionTitle>{title}</SectionTitle>
    {children && <Reveal className="section-heading-copy" delay={.08}><p>{children}</p></Reveal>}
  </div>;
}

function useControl<T extends HTMLElement>(ref: RefObject<T | null>) {
  const { ready, reduced } = usePortfolioMotion();
  useGSAP(() => {
    const node = ref.current;
    if (!node || !ready || reduced) return;
    // Icon feedback is independent of the magnetic translation on its parent.
    const icon = node.querySelector("svg");
    const animate = (active: boolean) => {
      if (node.matches(":disabled") || !icon) return;
      gsap.to(icon, { x: active ? 2 : 0, duration: .18, ease: "power2.out", overwrite: true });
    };
    const enter = () => { if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) animate(true); };
    const leave = () => animate(false);
    const down = () => animate(false);
    const focus = () => { if (node.matches(":focus-visible")) animate(true); };
    node.addEventListener("pointerenter", enter); node.addEventListener("pointerleave", leave);
    node.addEventListener("pointerdown", down); node.addEventListener("pointerup", leave);
    node.addEventListener("pointercancel", leave); node.addEventListener("focus", focus); node.addEventListener("blur", leave);
    return () => {
      node.removeEventListener("pointerenter", enter); node.removeEventListener("pointerleave", leave);
      node.removeEventListener("pointerdown", down); node.removeEventListener("pointerup", leave);
      node.removeEventListener("pointercancel", leave); node.removeEventListener("focus", focus); node.removeEventListener("blur", leave);
    };
  }, { scope: ref, dependencies: [ready, reduced], revertOnUpdate: true });
}
export function MotionLink(props: ComponentPropsWithoutRef<"a">) {
  const ref = useRef<HTMLAnchorElement>(null); useControl(ref);
  return <a {...props} ref={ref} className={`motion-control ${props.className ?? ""}`} />;
}
export function MotionButton(props: ComponentPropsWithoutRef<"button">) {
  const ref = useRef<HTMLButtonElement>(null); useControl(ref);
  return <button {...props} ref={ref} type={props.type ?? "button"} className={`motion-control ${props.className ?? ""}`} />;
}
export function CopyLabel({ copied, children }: { copied: boolean; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { reduced } = usePortfolioMotion();
  useGSAP(() => {
    if (!reduced) gsap.fromTo(ref.current, { y: 4, opacity: .6 }, { y: 0, opacity: 1, duration: .22, clearProps: "transform,opacity" });
  }, { scope: ref, dependencies: [copied, reduced], revertOnUpdate: true });
  return <span className="copy-label"><span ref={ref}>{children}</span></span>;
}
export function AnimatedMetric({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { ready, reduced } = usePortfolioMotion();
  useGSAP(() => {
    if (!ready || reduced || !ref.current) return;
    const node = ref.current.querySelector<HTMLElement>("[aria-hidden]")!;
    // Set the actual value once. Scaling the numerals avoids relayout on every frame.
    gsap.fromTo(node, { opacity: .3, yPercent: 32 }, {
      opacity: 1, yPercent: 0, duration: .82, ease: "expo.out", clearProps: "transform,opacity",
      scrollTrigger: { trigger: ref.current, start: "top 95%", once: true },
    });
  }, { scope: ref, dependencies: [ready, reduced, value], revertOnUpdate: true });
  return <span ref={ref}><span className="metric-accessible">{value.toLocaleString("en-IN")}</span><span className="metric-value" aria-hidden="true">{value.toLocaleString("en-IN")}</span></span>;
}
