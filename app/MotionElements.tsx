"use client";
import { useRef, type ReactNode, type ComponentPropsWithoutRef, type RefObject } from "react";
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

/** One owner per section; no nested transforms or masked text. Content is visible without JS. */
export function MotionSection({ children, ...props }: ComponentPropsWithoutRef<"section">) {
  const scope = useRef<HTMLElement>(null);
  const { ready } = usePortfolioMotion();
  useGSAP(() => {
    const section = scope.current;
    if (!ready || !section) return;
    const cleanups: (() => void)[] = [];
    const candidates = Array.from(section.querySelectorAll<HTMLElement>("[data-reveal], .section-heading, h1, h2, .hero-kicker, .studio-intro-label"));
    const groups = candidates.filter(node => !candidates.some(parent => parent !== node && parent.contains(node)));
    groups.forEach((node, index) => {
      // A restored scroll position must never re-hide already passed content.
      if (node.getBoundingClientRect().bottom <= 0) return;
      const hero = section.id === "intro";
      const greeting = hero && node.tagName === "H1";
      const targets = node.dataset.revealSequence || greeting ? Array.from(node.children) : [node];
      const panel = node.dataset.revealVariant === "panel";
      const slide = node.dataset.revealVariant === "slide";
      const tween = gsap.fromTo(targets, {
        y: greeting ? 22 : panel ? 28 : 12, x: slide ? -10 : 0,
        opacity: hero ? .65 : .45, scale: panel ? .975 : 1,
      }, {
        x: 0, y: 0, scale: 1, opacity: 1, duration: hero || panel ? .72 : .5, ease: "power3.out",
        stagger: greeting ? .055 : node.dataset.revealSequence ? .05 : 0,
        delay: hero ? Math.min(index * .08, .24) : Number(node.dataset.revealDelay || 0),
        paused: true, clearProps: "transform,opacity",
        onStart: () => { node.dataset.motionState = "entering"; },
        onComplete: () => { node.dataset.motionState = "settled"; },
      });
      node.dataset.motionState = "ready";
      ScrollTrigger.create({ trigger: node, start: "top 94%", end: "bottom top",
        once: true, onEnter: () => tween.play(), onLeave: () => tween.progress(1),
      });
      const focus = () => tween.progress(1);
      node.addEventListener("focusin", focus);
      cleanups.push(() => node.removeEventListener("focusin", focus));
    });
    const rule = section.querySelector(".section-rule > span");
    if (rule) gsap.fromTo(rule, { scaleX: .15 }, { scaleX: 1, duration: .7, ease: "power2.out",
      scrollTrigger: { trigger: section, start: "top 94%", once: true } });
    return () => cleanups.forEach(cleanup => cleanup());
  }, { scope, dependencies: [ready], revertOnUpdate: true });
  return <section {...props} ref={scope}>
    {props.className?.includes("section-block") && <span className="section-rule" aria-hidden="true"><span /></span>}
    {children}
  </section>;
}

export function AnimatedHeading({ children }: { children: string }) {
  return <h1>{children}</h1>;
}
export function SectionTitle({ children }: { children: string }) {
  return <h2 className="section-title">{children}</h2>;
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
    // Keep the hit target steady. Only its icon responds; no stretchy buttons.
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
    const count = { value: 0 };
    gsap.to(count, { value, duration: 1.2, ease: "power2.out",
      scrollTrigger: { trigger: ref.current, start: "top 95%", once: true },
      onUpdate: () => { node.textContent = Math.round(count.value).toLocaleString("en-IN"); },
      onComplete: () => { node.textContent = value.toLocaleString("en-IN"); } });
    return () => { node.textContent = value.toLocaleString("en-IN"); };
  }, { scope: ref, dependencies: [ready, reduced, value], revertOnUpdate: true });
  return <span ref={ref}><span className="metric-accessible">{value.toLocaleString("en-IN")}</span><span aria-hidden="true">{value.toLocaleString("en-IN")}</span></span>;
}
