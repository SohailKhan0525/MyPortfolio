import type { VirtualScrollData } from "lenis";

// Lenis tracks each drag 1:1. Only the release gets an inertial tail.
export const touchOptions = {
  syncTouch: true,
  touchMultiplier: 1,
  syncTouchLerp: .084,
  touchInertiaExponent: 1.62,
};

// Give the transcript the gesture only while it can move in that direction.
function scrollsTranscript(target: EventTarget | null, delta: number) {
  const history = target instanceof Element ? target.closest(".terminal-history") : null;
  if (!history) return false;
  return delta < 0 ? history.scrollTop > 1 : history.scrollTop + history.clientHeight < history.scrollHeight - 1;
}

export function createScrollInput() {
  let axis: "pending" | "page" | "native" = "pending";
  let lastMove = 0;
  return ({ event, deltaX, deltaY }: VirtualScrollData) => {
    if (event.type === "keydown") return !event.defaultPrevented;
    if (!("touches" in event)) {
      return !event.defaultPrevented && !event.shiftKey && !event.metaKey &&
        Math.abs(deltaY) >= Math.abs(deltaX) && !scrollsTranscript(event.target, deltaY);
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
      axis = Math.abs(deltaX) > Math.abs(deltaY) || scrollsTranscript(event.target, deltaY) ? "native" : "page";
    }
    lastMove = event.timeStamp;
    return axis === "page";
  };
}
