"use client";
import { Fragment, useRef, type ReactNode, type ComponentPropsWithoutRef, type RefObject } from "react";
import { gsap, useGSAP } from "./gsap";
import { playContent } from "./content-motion";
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
    // Entrances own the letters and controls. The outer wrappers carry the
    // reversible transition as a chapter crosses the sticky header.
    const compact = matchMedia("(max-width: 48rem)").matches;
    const distance = compact ? 12 : 24;
    const title = section.querySelector<HTMLElement>("h1, h2");
    if (title) {
      const hero = section.id === "intro";
      if (hero) {
        gsap.from(title.querySelectorAll(".name-stroke path"), {
          scaleX: 0, transformOrigin: "left center", stagger: .16, delay: .52,
          duration: .58, ease: "expo.inOut",
        });
        // Only the outer strips move on scroll. The letter and button
        // entrances remain independent of this reversible transition.
        gsap.timeline({
          scrollTrigger: { trigger: section, start: 0, end: "bottom 95px", scrub: .19 },
          defaults: { ease: "power1.in", duration: .46 },
        })
          .to(section.querySelector(".availability-wrap"), { y: -distance * 1.2, opacity: .2 }, 0)
          .to(section.querySelector(".greeting-bio"), { y: -distance * .85, opacity: .42 }, .36)
          .to(section.querySelector(".greeting-actions"), { y: -distance * .35, opacity: .65 }, .54);
      }
      const words = title.querySelectorAll(hero ? ".greeting-words" : "[data-word]");
      gsap.to(words, {
        x: (i: number) => hero ? (i ? distance : -distance) : 0,
        y: hero ? -distance : 0, yPercent: hero ? 0 : -48,
        opacity: hero ? .64 : .25, stagger: .07, ease: "power1.in",
        scrollTrigger: {
          trigger: title, start: hero ? 0 : "bottom 170px", end: "bottom 55px",
          scrub: .16, invalidateOnRefresh: true,
        },
      });
    }
    // Transition from the open page into the two landscape windows. The
    // measured outer boxes stay put, including during anchor navigation.
    for (const frame of section.querySelectorAll<HTMLElement>(".shell-window, .note-window")) {
      const scene = frame.closest(".vista");
      if (!scene) continue;
      gsap.timeline({
        scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: .21 },
        defaults: { ease: "sine.inOut" },
      }).fromTo(frame, { y: distance, scale: .97 }, { y: 0, scale: 1, duration: .3 }, 0)
        .to(frame, { y: -distance, scale: .97, duration: .29 }, .71);
    }
    return playContent(section);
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
      const mark = icon ?? node.querySelector(".chip-text");
      if (!mark) return;
      const nudge = gsap.to(mark, {
        x: icon ? 3 : 0, y: -2, scale: icon ? 1.08 : 1.05,
        duration: .32, ease: "power3.out", paused: true,
      });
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
    // Bounce the arrow within its own label. Copy feedback can replace its SVG.
    if (icon && !node.querySelector(".copy-label")) {
      const down = node.getAttribute("href") === "#work";
      sweep.to(icon, {
        x: down ? 0 : 2, y: down ? 3 : -2, rotation: down ? 0 : 6,
        duration: .38, ease: "back.out(1.7)",
      }, .04).to(icon, {
        x: 0, y: 0, rotation: 0, duration: .34, ease: "power2.out",
      }, .49);
    }
    const press = gsap.to(label, { scale: .935, duration: .14, ease: "power2.out", paused: true });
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
  if (className === "terminal-chip") return <span className="chip-text">{children}</span>;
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
