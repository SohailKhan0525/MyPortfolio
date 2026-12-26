import type { VirtualScrollData } from "lenis";

// Lenis tracks each drag 1:1. Only the release gets an inertial tail.
export const touchOptions = {
  syncTouch: true,
  touchMultiplier: 1,
  syncTouchLerp: .095,
  touchInertiaExponent: 1.62,
};

export function createScrollInput() {
  let axis: "pending" | "page" | "native" = "pending";
  let lastMove = 0;
  return ({ event, deltaX, deltaY }: VirtualScrollData) => {
    if (!("touches" in event)) {
      return !event.defaultPrevented && !event.shiftKey && !event.metaKey && Math.abs(deltaY) >= Math.abs(deltaX);
    }

    // Lock the direction for the whole gesture. A diagonal tail on a horizontal
    // project swipe or the last finger of a pinch must never fling the page.
    if (event.type === "touchstart") {
      axis = "pending";
      lastMove = 0;
    }
    if (event.touches.length > 1 || event.defaultPrevented || (window.visualViewport?.scale ?? 1) > 1.01) {
      axis = "native";
    }
    if (axis === "native") return false;
    if (event.type === "touchstart") return true; // Stops an existing glide.
    if (event.type === "touchend") {
      // Lenis reuses the final move delta, even after a finger paused.
      return axis === "page" && event.timeStamp - lastMove < 100;
    }
    if (!event.cancelable) {
      axis = "native";
      return false;
    }
    if (axis === "pending" && (deltaX || deltaY)) {
      axis = Math.abs(deltaX) > Math.abs(deltaY) ? "native" : "page";
      const history = event.target instanceof Element ? event.target.closest(".terminal-history") : null;
      // A short or exhausted transcript should pass a vertical swipe to the page.
      if (history && (deltaY < 0 ? history.scrollTop > 1 : history.scrollTop + history.clientHeight < history.scrollHeight - 1)) {
        axis = "native";
      }
    }
    lastMove = event.timeStamp;
    return axis === "page";
  };
}
