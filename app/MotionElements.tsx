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
    const phone = window.matchMedia("(max-width: 48rem)").matches;
    const listeners = new AbortController();

    // Keep the entrance mask and the scroll drift on separate elements.
    // The robot, text layout and button hit areas stay anchored.
    if (hero) {
      gsap.to("h1 > .greeting-words", {
        x: index => (index ? 1 : -1) * Math.min(window.innerWidth * .018, 30),
        y: () => -Math.min(window.innerWidth * .016, 20),
        ease: "none",
        scrollTrigger: {
          trigger: section.querySelector("h1"), start: 0, end: "bottom 62px",
          scrub: .22, invalidateOnRefresh: true,
        },
      });
    }

    function enter(node: HTMLElement, timeline: gsap.core.Timeline) {
      node.dataset.motionState = "ready";
      timeline.eventCallback("onStart", () => { node.dataset.motionState = "entering"; });
      timeline.eventCallback("onComplete", () => { node.dataset.motionState = "settled"; });
      const settle = () => { timeline.progress(1).pause(); };
      node.addEventListener("focusin", settle, { signal: listeners.signal });
      if (node.contains(document.activeElement)) settle();
      else if (hero) timeline.play();
      else ScrollTrigger.create({
        trigger: node, start: phone ? "top 91%" : "top 93%", end: "bottom top", once: true,
        onEnter: () => timeline.play(), onLeave: settle,
      });
    }

    for (const heading of section.querySelectorAll<HTMLElement>("h1,h2,h3")) {
      const words = heading.querySelectorAll("[data-word]");
      if (!words.length || heading.getBoundingClientRect().bottom < 0) continue;
      const timeline = gsap.timeline({ paused: true });
      timeline.fromTo(words, {
        yPercent: 116, opacity: .25, rotation: hero ? 5 : 3,
        transformOrigin: "0% 100%",
      }, {
        yPercent: 0, rotation: 0, opacity: 1, duration: hero ? .98 : phone ? .76 : .86,
        stagger: hero ? .065 : phone ? .036 : .048, ease: "power3.out", clearProps: "transform,transformOrigin,opacity",
      }, hero ? .06 : 0);
      const face = heading.querySelector(".face-entrance");
      if (face) timeline.fromTo(face, { scale: .76, rotation: -10, y: 14, opacity: .3 }, {
        scale: 1, rotation: 0, y: 0, opacity: 1, duration: .94, ease: "back.out(1.35)", clearProps: "transform,opacity",
      }, .1);
      enter(heading, timeline);
    }

    // The outer wrapper is the trigger. Animated children never move its measurement.
    const groups = section.querySelectorAll<HTMLElement>("[data-reveal], .learning-stop, .ai-card, .data-instrument");
    groups.forEach((node, index) => {
      if (node.getBoundingClientRect().bottom < 0) return;
      const panel = node.dataset.revealVariant === "panel" || node.matches(".data-instrument");
      const slide = node.dataset.revealVariant === "slide";
      const sequence = node.hasAttribute("data-reveal-sequence");
      const targets = sequence ? Array.from(node.children).filter(child => !child.matches("h1,h2,h3, .pixel-art")) :
        [node.querySelector(":scope > .motion-reveal-content, :scope > .learning-copy, :scope > .ai-card-arrival") ?? node];
      if (targets.length === 0) return;
      const delay = hero ? [0, .18, .28][index] ?? 0 : phone ? 0 : Number(node.dataset.revealDelay || 0);
      const scale = panel && !sequence;
      const rise = phone ? (panel ? 22 : 16) : (panel ? 32 : 22);
      const reveal = (trigger: HTMLElement, items: Element[]) => {
        const timeline = gsap.timeline({ paused: true });
        timeline.fromTo(items, {
          y: rise, opacity: .18, ...(slide && { x: -10 }), ...(scale && { scale: phone ? .985 : .97 }),
        }, {
          y: 0, opacity: 1, ...(slide && { x: 0 }), ...(scale && { scale: 1 }),
          duration: panel ? .88 : phone ? .7 : .78,
          ease: "power3.out", stagger: phone ? .046 : .064,
          clearProps: "transform,opacity",
        }, delay);

        // Small details share the trigger, the playhead and its focus/skip behavior.
        const accents = trigger.querySelectorAll(".greeting-bio svg, .window-dots i, .tool-shelf article > svg");
        if (accents.length) {
          timeline.fromTo(accents, {
            scale: .44, rotation: (i: number) => (i + index) % 2 ? -18 : 18, transformOrigin: "50% 50%",
          }, {
            scale: 1, rotation: 0, duration: .68, stagger: .075, ease: "back.out(1.9)",
            clearProps: "transform,transformOrigin",
          }, delay + .1);
        }
        enter(trigger, timeline);
      };
      // In a single column, lower paragraphs can be a whole screen away.
      if (phone && sequence && node.matches(".about-copy, .send-note, .process-story")) {
        for (const item of targets) {
          if (item instanceof HTMLElement) reveal(item, [item]);
          else reveal(node, [item]);
        }
      } else {
        reveal(node, targets);
      }
    });
    return () => listeners.abort();
  }, { scope });
  return <section {...props} ref={scope}>{children}</section>;
}

export function SectionHeading({ title, children, art }: { title: string; children?: ReactNode; art?: ReactNode }) {
  return <div className="section-heading">{art}<SectionTitle>{title}</SectionTitle>
    {children && <Reveal className="section-heading-copy" delay={.08}><p>{children}</p></Reveal>}
  </div>;
}

/** The wave travels behind the label. The anchor and its focus ring stay put. */
function useControl<T extends HTMLElement>(ref: RefObject<T | null>) {
  useGSAP(() => {
    const node = ref.current;
    if (!node) return;
    const fill = node.querySelector(".ink-wave");
    const label = node.querySelector(".ink-label");
    const icon = node.querySelector("svg");
    if (!label || !fill) {
      if (!icon) return;
      const nudge = gsap.to(icon, { x: 3, duration: .28, ease: "power3.out", paused: true });
      const enter = () => nudge.play();
      const leave = () => nudge.reverse();
      const events = new AbortController();
      const options = { signal: events.signal };
      node.addEventListener("pointerenter", enter, options);
      node.addEventListener("pointerdown", enter, options);
      node.addEventListener("focus", enter, options);
      for (const event of ["pointerleave", "pointercancel", "pointerup", "blur"]) node.addEventListener(event, leave, options);
      return () => events.abort();
    }

    // Let a tap play the whole sweep. A mouse or keyboard can hold it filled.
    const sweep = gsap.timeline({ paused: true })
      .fromTo(fill, { y: 0, yPercent: 102 }, { y: 0, yPercent: 0, duration: .48, ease: "power3.out" }, 0)
      .set(label, { color: "#fff" }, .065)
      .to(fill, { yPercent: -102, duration: .42, ease: "power2.inOut" }, .48)
      .set(label, { clearProps: "color" }, .68);
    const press = gsap.to(label, { scale: .94, duration: .16, ease: "power2.out", paused: true });
    let hovering = false;
    let focused = false;
    let hold: gsap.core.Tween | undefined;
    const show = () => {
      if (node.matches(":disabled")) return;
      hold?.kill();
      if (sweep.time() > .68) sweep.restart();
      hold = sweep.tweenTo(.48);
    };
    const leave = () => {
      press.reverse();
      if (hovering || focused) return;
      hold?.kill();
      if (sweep.time() > 0) sweep.play();
    };
    const events = new AbortController();
    const options = { signal: events.signal };
    node.addEventListener("pointerenter", (event: PointerEvent) => {
      if (event.pointerType === "mouse") { hovering = true; show(); }
    }, options);
    node.addEventListener("pointerleave", () => { hovering = false; leave(); }, options);
    node.addEventListener("pointerdown", (event: PointerEvent) => {
      if (event.button || node.matches(":disabled")) return;
      press.play();
      if (event.pointerType !== "mouse") {
        hold?.kill();
        sweep.restart();
      }
    }, options);
    node.addEventListener("pointerup", leave, options);
    node.addEventListener("pointercancel", () => {
      hovering = false;
      press.reverse();
      if (!focused) { hold?.kill(); sweep.pause(0); }
    }, options);
    node.addEventListener("focus", () => {
      focused = node.matches(":focus-visible");
      if (focused) show();
    }, options);
    node.addEventListener("blur", () => { focused = false; leave(); }, options);
    return () => { events.abort(); hold?.kill(); };
  }, { scope: ref });
}

function ControlFace({ children, className }: { children: ReactNode; className?: string }) {
  if (!className?.split(" ").some(name => ["action", "studio-header-contact", "button", "project-explorer-link"].includes(name))) {
    return children;
  }
  return <>
    <span className="ink-clip" aria-hidden="true"><span className="ink-wave" /></span>
    <span className="ink-label">{children}</span>
  </>;
}

export function MotionLink({ children, className, ...props }: ComponentPropsWithoutRef<"a">) {
  const ref = useRef<HTMLAnchorElement>(null);
  useControl(ref);
  return <a {...props} ref={ref} className={`motion-control ${className ?? ""}`}>
    <ControlFace className={className}>{children}</ControlFace>
  </a>;
}
export function MotionButton({ children, className, ...props }: ComponentPropsWithoutRef<"button">) {
  const ref = useRef<HTMLButtonElement>(null);
  useControl(ref);
  return <button {...props} ref={ref} type={props.type ?? "button"} className={`motion-control ${className ?? ""}`}>
    <ControlFace className={className}>{children}</ControlFace>
  </button>;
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
