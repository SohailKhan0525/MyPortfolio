import { SplitText } from "gsap/SplitText";
import { gsap, ScrollTrigger } from "./gsap";

// Temporary glyphs have a known initial pose. Writing the transform directly
// keeps GSAP from reading a computed transform matrix for every new letter.
const textLift: gsap.Plugin = {
  name: "textLift",
  init(target, pose) {
    this.style = (target as HTMLElement).style;
    this.rise = pose.yPercent;
    this.tilt = pose.rotation ?? 0;
  },
  render(progress, data) {
    const remaining = 1 - progress;
    data.style.transform = `translateY(${remaining * data.rise}%) rotate(${remaining * data.tilt}deg)`;
  },
};
gsap.registerPlugin(SplitText, textLift);

type Effect = "headline" | "caption" | "ripple" | "prose" | "panel" | "row" | "action" | "icon" | "slide";
type Cue = [effect: Effect, selector: string, delay?: number, spread?: number];
type Sequence = { trigger: HTMLElement; cues: Cue[]; offset: number };

export function sequences(root: HTMLElement) {
  const list: Sequence[] = [];
  const add = (selector: string, cues: Cue[], stagger = 0, columns = Infinity) => {
    root.querySelectorAll<HTMLElement>(selector).forEach((trigger, i) => {
      list.push({ trigger, cues, offset: i % columns * stagger });
    });
  };

  // Split only stable text leaves. Never replace a React input, link, SVG,
  // live region, accordion or a project title that can change during selection.
  if (root.dataset.reader) {
    add("h1", [["headline", "", .06, .3]]);
    if (root.dataset.reader === "resume") {
      add(".resume-top .text-button, .resume-actions .button", [["action", ""]], .07);
      add(".resume-heading p", [["ripple", "", .21, .31]]);
      add(".resume-section h2", [["headline", "", 0, .22]]);
      add(".resume-section:first-child p", [["prose", "", .05, .32]]);
      add(".resume-item", [
        ["row", ""], ["caption", "h3", .04, .19],
        ["ripple", ".resume-meta", .11, .24],
        ["prose", "p:not(.resume-meta)", .11, .26],
      ], .045, 3);
      add(".resume-skills > span", [["caption", "", .04, .18]], .036, 4);
      add(".resume-links p", [["slide", ""]], .065);
    } else {
      add(":scope > p", [["prose", "", .17, .33]]);
      add(":scope > .button", [["action", "", .34]]);
    }
    return list;
  }
  add("h1, h2.section-title", [["headline", "[data-word]", 0, .27]]);
  add(".section-heading-copy p, .process-story > p, .send-note > p", [["ripple", "", 0, .32]]);
  add(".about-copy > p", [["prose", "", 0, .32]]);
  switch (root.id) {
    case "intro":
      add(".availability", [["action", ""], ["icon", "i", .09]]);
      add(".greeting-bio", [
        ["ripple", "span", .17, .32],
        ["icon", "svg", .25, .15],
      ]);
      add(".greeting-actions", [["action", ".action", .32, .09]]);
      break;
    case "desk":
      add(".shell-window", [
        ["panel", ".motion-reveal-content"],
        ["row", ".terminal-top", .04], ["row", ".terminal-status", .18], ["icon", ".window-dots i", .1, .1],
        ["caption", ".terminal-tab", .12, .19],
        ["row", ".terminal-boot > div, .terminal-history, .terminal-form", .16, .16],
        ["ripple", ".terminal-boot > div:last-child", .21, .24],
      ]);
      add(".terminal-help", [["action", ".terminal-chip", 0, .2]]);
      break;
    case "process":
      add(".story-link", [["action", ""]]);
      add(".data-instrument", [["panel", ""]]);
      break;
    case "work":
      add(".project-explorer-toolbar", [
        ["row", ".project-explorer-filters"], ["action", ".project-explorer-filter, .project-explorer-pagination button", .04, .17],
      ]);
      add(".project-explorer-choice", [
        ["slide", ".project-explorer-option"],
        ["caption", ".project-explorer-name strong", .025, .16],
      ], .035);
      add(".project-explorer-detail", [["panel", ""]]);
      add(".project-explorer-actions", [["action", "a", 0, .08]]);
      break;
    case "ai-era":
      add(".ai-card", [
        ["panel", ".ai-card-arrival"],
        ["caption", ".ai-card-title small", .055, .14],
        ["caption", ".ai-card-title strong", .1, .18],
        ["ripple", ".ai-status > span", .19, .16], ["icon", ".ai-caret svg", .06],
      ]);
      break;
    case "about":
      add(".activity-card", [
        ["panel", ""], ["caption", ".activity-head h3", .05],
        ["ripple", ".activity-head p", .12], ["action", ".activity-head a", .18],
      ]);
      break;
    case "journey":
      add(".learning-stop", [
        ["caption", ".learning-node-number", 0, .08], ["panel", ".learning-copy", .035],
        ["caption", "h3", .09, .19], ["ripple", "p", .15, .18],
      ], .065);
      break;
    case "skills":
      add(".tool-shelf article", [
        ["slide", ""], ["icon", ":scope > svg"], ["caption", "h3", .045, .18], ["caption", "p", .12, .21],
      ], .065, 3);
      break;
    case "contact":
      add(".contact-email", [["caption", "", 0, .3]]);
      add(".social-actions", [["action", ".action", 0, .12]]);
      add(".note-window", [
        ["panel", ".motion-reveal-content"],
        ["caption", ".studio-contact-form h3", .05], ["ripple", ".studio-contact-form > p", .11],
      ]);
      add(".composer-fields label", [["row", ""]], .045, 2);
      add(".composer-foot", [["ripple", ":scope > span"], ["action", "button", .09]]);
      break;
    case "portfolio-footer":
      add(".footer-main", [
        ["icon", ".brand-mark"], ["caption", ".footer-brand strong", .02],
        ["row", ".footer-brand > div > span", .09], ["action", ".footer-links a", .06, .29],
        ["icon", ".footer-links a svg", .32, .12],
      ]);
      add(".footer-theme-control", [["row", ":scope > span"], ["action", "button", .05, .075]]);
      add(".footer-bottom", [["row", ":scope > div, :scope > span"], ["action", ".footer-back-top", .06]]);
      break;
    case "analytics":
      add(".vs-card", [
        ["headline", "[data-word]"], ["row", ".vs-updated, .vs-stat", .1, .18],
        ["panel", ".vs-chart", .15],
      ]);
      break;
  }
  return list;
}

// A quick exposure keeps letters legible while their longer motion settles.
// Both tracks use independent easing and start times on the real content.
function movement(effect: Effect, compact: boolean, index = 0) {
  switch (effect) {
    case "headline": return { yPercent: 110, rotation: compact ? 3 : 7 };
    case "caption": return { yPercent: compact ? 32 : 46, rotation: 2 };
    case "ripple": return { yPercent: (compact ? 16 : 23) * (.75 + .25 * Math.cos(index * .45)) };
    case "prose": return { yPercent: compact ? 24 : 38 };
    case "panel": return { y: compact ? 25 : 44, scale: compact ? .978 : .952 };
    case "slide": return { x: compact ? 15 : -25, y: 6 };
    case "action": return { y: compact ? 10 : 16, scale: .92 };
    case "icon": return { scale: .42, rotation: -22 };
    case "row": return { y: compact ? 10 : 18 };
  }
}

export function buildEntrance({ trigger, cues, offset }: Sequence, compact: boolean) {
  const timeline = gsap.timeline({ paused: true });
  const restores: (() => void)[] = [];
  const layers = cues.map(([effect, selector, delay = 0, spread = .16]) => {
    let targets = selector ? Array.from(trigger.querySelectorAll<Element>(selector)) : [trigger];
    const words = effect === "prose";
    const text = effect === "headline" || effect === "caption" || effect === "ripple" || words;
    if (targets.length && text) {
      // SplitText measures each source. Word/character wrapping needs no line
      // geometry, so measure detached copies and commit once per text leaf.
      const sources = targets.map(node => node.cloneNode(true) as HTMLElement);
      const split = SplitText.create(sources, {
        type: words ? "words" : "words,chars", tag: "span", deepSlice: false,
        wordsClass: "motion-token", charsClass: "motion-glyph",
      });
      targets.forEach((node, i) => {
        const original = Array.from(node.childNodes);
        const label = node.getAttribute("aria-label");
        if (label === null) node.setAttribute("aria-label", node.textContent?.trim() || "");
        node.replaceChildren(...Array.from(sources[i].childNodes));
        restores.push(() => {
          node.replaceChildren(...original);
          if (label === null) node.removeAttribute("aria-label");
        });
      });
      targets = words ? split.words : split.chars;
    }
    return { effect, targets, text, delay, spread };
  });
  const speed = compact ? .82 : 1;
  for (const { effect, targets, text, delay, spread } of layers) {
    const duration = effect === "headline" ? .96 : effect === "panel" ? .85 : effect === "ripple" ? .52 : .68;
    const ease = effect === "icon" ? "back.out(1.8)" : effect === "action" ? "back.out(1.25)" : "power3.out";
    const start = delay * speed + (compact ? 0 : offset);
    const step = spread * speed / Math.max(1, targets.length - 1);
    targets.forEach((target, index) => {
      // Sweep large headlines at a varying pace and keep the wave in shorter
      // captions gentle enough for reading. Each glyph only lives for this reveal.
      const fraction = index / Math.max(1, targets.length - 1);
      const at = start + (effect === "headline" ? spread * speed * Math.sin(fraction * Math.PI / 2) : step * index);
      if (text) {
        const letter = target as HTMLElement;
        letter.style.opacity = "0";
        const pose = movement(effect, compact, index);
        timeline.to(letter, { textLift: pose, ease, duration: duration * speed }, at);
        timeline.to(letter, {
          opacity: 1, duration: (effect === "headline" ? .48 : .36) * speed, ease: "power1.out",
        }, at + .018);
        return;
      }
      timeline.fromTo(target, movement(effect, compact), {
        x: 0, y: 0, yPercent: 0, scale: 1, rotation: 0, force3D: false,
        ease, duration: duration * speed, clearProps: "transform",
      }, at);
      timeline.fromTo(target, { opacity: effect === "panel" ? .28 : 0 }, {
        opacity: 1, duration: .36 * speed,
        ease: "power1.out", clearProps: "opacity",
      }, at + .018);
    });
  }
  return {
    timeline,
    dispose() {
      timeline.kill();
      restores.splice(0).forEach(restore => restore());
    },
  };
}

/** Prepare a sequence only at its viewport edge. No permanent letter DOM,
 * no per-character ScrollTriggers, and no work on skipped sections. */
export function playContent(root: HTMLElement, marker?: HTMLElement) {
  const first = root.id === "intro";
  const screen = window.matchMedia("(max-width: 48rem)");
  const disposers: (() => void)[] = [];
  const events = new AbortController();
  const groups = sequences(root);
  // A vertical scroll position cannot tell which names are in the phone's
  // horizontal project rail. Wait for the corresponding button to slide in.
  const choices = new Map<Element, () => void>();
  const rail = root.id === "work" && "IntersectionObserver" in window
    ? new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) choices.get(target)?.();
      }
    })
    : undefined;
  for (const group of groups) {
    const { trigger } = group;
    let entrance: ReturnType<typeof buildEntrance> | undefined;
    let active: gsap.Context | undefined;
    trigger.dataset.motionState = "ready";

    function finish() {
      if (trigger.dataset.motionState === "settled") return;
      if (choices.delete(trigger)) rail?.unobserve(trigger);
      trigger.dataset.motionState = "settled";
      if (entrance?.timeline.progress() === 1) {
        entrance.dispose();
        active?.kill(false);
      } else active?.revert();
      active = undefined;
      entrance = undefined;
    }
    function enter() {
      if (trigger.dataset.motionState !== "ready") return;
      if (trigger.contains(document.activeElement) || trigger.closest("[hidden]")) return finish();
      if (choices.delete(trigger)) rail?.unobserve(trigger);
      trigger.dataset.motionState = "entering";
      active = gsap.context(() => {
        entrance = buildEntrance(group, screen.matches);
        entrance.timeline.eventCallback("onComplete", finish).play();
        return entrance.dispose;
      }, trigger);
    }
    trigger.addEventListener("focusin", finish, { signal: events.signal });
    trigger.addEventListener("pointerdown", finish, { signal: events.signal, passive: true });
    if (first) enter();
    else if (rail && trigger.matches(".project-explorer-choice")) {
      choices.set(trigger, enter);
      rail.observe(trigger);
    } else {
      ScrollTrigger.create({
        trigger: marker || trigger,
        start: marker ? () => "top bottom-=" + Math.round(trigger.offsetTop * .78) : "top 98%",
        end: "bottom top", once: true,
        onEnter: self => self.progress === 1 ? finish() : enter(), onLeave: finish,
      });
    }
    disposers.push(() => {
      finish();
      delete trigger.dataset.motionState;
    });
  }
  return () => {
    rail?.disconnect();
    events.abort();
    disposers.forEach(dispose => dispose());
  };
}
