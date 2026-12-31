// Node 22.18+. Use the production input filter with deterministic touch timestamps.
const assert = require("node:assert/strict");
const { createScrollInput, touchOptions } = require("../app/scroll-input.ts");
global.window = { innerHeight: 844, visualViewport: { scale: 1 } };
global.Element = class {};
function gesture(hz, rate, { delay = 12, reversed = false, target = null, horizontal = false, pinch = false } = {}) {
  let speed;
  const input = createScrollInput(value => { speed = value; });
  const step = 1000 / hz;
  const send = (type, timeStamp, deltaY = 0) => input({
    event: { type, timeStamp, target, touches: { length: type === "touchend" ? 0 : pinch ? 2 : 1 }, cancelable: true },
    deltaX: horizontal ? 70 : 0, deltaY,
  });
  send("touchstart", 0);
  for (let i = 1; i <= 12; i++) send("touchmove", i * step, rate * step * (reversed && i > 10 ? -1 : 1));
  send("touchend", 12 * step + delay, rate * step);
  return speed;
}
// The first 60 Hz coast frame should continue the preceding drag.
const initialStep = rate => gesture(60, rate) ** touchOptions.touchInertiaExponent * touchOptions.syncTouchLerp;
for (const rate of [.5, 1, 2]) assert(Math.abs(initialStep(rate) - rate * 1000 / 60) < .001);
assert(initialStep(.1) < 1);
const slow = gesture(60, .25);
const flick = gesture(60, 2);
assert(flick > slow && slow > 0);
for (const hz of [30, 90, 120, 144]) assert(Math.abs(gesture(hz, 2) - flick) < .001);
assert.equal(gesture(60, 2, { delay: 150 }), 0);
assert(gesture(60, 2, { delay: 75 }) < flick);
assert(gesture(60, 2, { reversed: true }) < 0);
assert(gesture(60, 15) ** touchOptions.touchInertiaExponent <= window.innerHeight * .8 + .001);
assert.equal(gesture(60, 1, { horizontal: true }), undefined);
assert.equal(gesture(60, 1, { pinch: true }), undefined);
const history = { scrollTop: 5, scrollHeight: 200, clientHeight: 100 };
const target = new Element();
target.closest = () => history;
assert.equal(gesture(60, 1, { target }), undefined);
history.scrollTop = 100;
assert(gesture(60, 1, { target }) > 0);
console.log("Matched release at 30–144 Hz, held finger, direction reversal, flick cap, horizontal gestures, pinch and terminal boundaries passed");
