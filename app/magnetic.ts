import { gsap } from "./gsap";

const magnetic = "a[href]:not(.skip-link), button.action, button.button, .terminal-chip, .terminal-submit, .project-explorer-pagination button, [data-magnetic]";

/** Pull only the painted control. The counter-translated hit area stays at its resting position. */
export function createMagnet() {
  const offsets = new Map<HTMLElement, { x: number; y: number }>();
  let active: HTMLElement | null = null;
  let cx = 0, cy = 0;

  function clear(node: HTMLElement) {
    const offset = offsets.get(node);
    if (offset) gsap.killTweensOf(offset);
    offsets.delete(node);
    node.removeAttribute("data-pulled");
    node.style.removeProperty("--pull-x");
    node.style.removeProperty("--pull-y");
  }
  function move(node: HTMLElement, x: number, y: number, release = false) {
    const offset = offsets.get(node)!;
    gsap.to(offset, {
      x, y, duration: release ? .7 : .44, ease: release ? "expo.out" : "power3.out",
      overwrite: true,
      onUpdate: () => {
        node.style.setProperty("--pull-x", offset.x.toFixed(2) + "px");
        node.style.setProperty("--pull-y", offset.y.toFixed(2) + "px");
      },
      onComplete: () => { if (release) clear(node); },
    });
  }
  function point(control: HTMLElement | null, x: number, y: number) {
    const next = control?.matches(magnetic) && !control.closest("[data-no-magnet], [data-menu-surface=mobile]") ? control : null;
    if (active !== next) {
      if (active) move(active, 0, 0, true);
      active = next;
      if (!next) return;
      const offset = offsets.get(next) ?? { x: 0, y: 0 };
      offsets.set(next, offset);
      const box = next.getBoundingClientRect();
      cx = box.left + box.width / 2 - offset.x;
      cy = box.top + box.height / 2 - offset.y;
      next.dataset.pulled = "";
    }
    if (!active) return;
    const power = active.matches(".action, .button, .studio-header-contact, .project-explorer-link") ? .18 : .105;
    move(active, gsap.utils.clamp(-9, 9, (x - cx) * power), gsap.utils.clamp(-5, 5, (y - cy) * power));
  }
  return {
    point,
    release: () => point(null, 0, 0),
    destroy: () => { active = null; offsets.forEach((_, node) => clear(node)); },
  };
}
