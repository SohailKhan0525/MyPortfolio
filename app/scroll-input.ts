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

export function createScrollInput(setReleaseSpeed: (speed: number) => void) {
  let axis: "pending" | "page" | "native" = "pending";
  let lastMove = 0;
  let speed = 0;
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
      lastMove = event.timeStamp;
      speed = 0;
    }
    if (event.touches.length > 1 || event.defaultPrevented || (window.visualViewport?.scale ?? 1) > 1.01) {
      axis = "native";
    }
    if (axis === "native") return false;
    if (event.type === "touchstart") return true; // Stops an existing glide.
    if (event.type === "touchend") {
      if (axis !== "page") return false;
      // Lenis derives inertia from its last rendered frame. If a frame lands
      // between the last move and lift, that delta can be almost zero.
      const age = event.timeStamp - lastMove;
      const freshness = Math.min(1, Math.max(0, (100 - age) / 55));
      // Match the first coast frame to the drag velocity. Lenis applies
      // an exponent to the release speed before damping the remaining travel.
      // Taper small adjustments and cap a flick at 80% of one screen.
      const magnitude = Math.abs(speed);
      const coast = magnitude * Math.min(1, magnitude / 7) * freshness / touchOptions.syncTouchLerp;
      const travel = Math.min(window.innerHeight * .8, coast);
      setReleaseSpeed(Math.sign(speed) * travel ** (1 / touchOptions.touchInertiaExponent));
      return true;
    }
    if (!event.cancelable) {
      axis = "native";
      return false;
    }
    if (axis === "pending" && (deltaX || deltaY)) {
      axis = Math.abs(deltaX) > Math.abs(deltaY) || scrollsTranscript(event.target, deltaY) ? "native" : "page";
    }
    if (axis !== "page") return false;
    // Express finger speed in pixels per 60 Hz frame, regardless of the panel's refresh rate.
    const elapsed = Math.max(4, event.timeStamp - lastMove);
    const sample = deltaY * (1000 / 60) / elapsed;
    const sameDirection = speed * sample > 0 && elapsed < 100;
    speed = sameDirection ? speed + (sample - speed) * (1 - Math.exp(-elapsed / 34)) : sample;
    lastMove = event.timeStamp;
    return true;
  };
}
