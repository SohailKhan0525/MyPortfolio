// Run with Node 22.18+ so the test can load the actual TypeScript module.
const assert = require("node:assert/strict");
const { drawings, createDrawing, ink } = require("../app/pixel-art.ts");
const fs = require("node:fs");

const home = fs.readFileSync(require.resolve("../app/page.tsx"), "utf8");
const mounted = Array.from(home.matchAll(/<PixelIllustration name="(\w+)"/g), match => match[1]);
assert.deepEqual(mounted.slice().sort(), Object.keys(drawings).sort());

let total = 0;
for (const name of mounted) {
  const rows = drawings[name];
  assert(rows.every(row => row.length === rows[0].length));
  const colors = rows.join("").replaceAll(".", "");
  assert([...colors].every(key => Object.hasOwn(ink, key)));
  let calls = 0;
  const { assemble, release, paint } = createDrawing(name, () => calls++);
  const entry = assemble.getChildren(true, true, false);
  const exit = release.getChildren(true, true, false);
  assert.equal(entry.length, colors.length);
  assert.equal(exit.length, entry.length);
  const cells = entry.map(tween => tween.targets()[0]);
  assert.equal(new Set(cells).size, cells.length);
  assert.deepEqual(new Set(exit.map(tween => tween.targets()[0])), new Set(cells));
  for (const tween of [...entry, ...exit]) {
    assert(tween.duration() > 0);
    assert.equal(tween.repeat(), 0);
    assert.equal(tween.targets().length, 1);
  }
  function frame() {
    const rects = [];
    paint({ canvas: { width: 176, height: 148 }, clearRect() {},
      fillRect(x, y, w, h) {
        if (w && h) rects.push([x, y, w, h, this.fillStyle, this.globalAlpha]);
      },
    });
    return rects;
  }
  assert.equal(frame().length, 0);
  assemble.progress(.45);
  const incoming = frame();
  assert(incoming.length > 0);
  assemble.progress(1);
  const full = frame();
  assert.notDeepEqual(incoming, full);
  assert.equal(full.length, cells.length);
  assert.equal(new Set(full.map(([x, y]) => x + "," + y)).size, cells.length);
  assert(full.every(([x, y, w, h, , alpha]) => x >= 0 && x+w <= 176 && y >= 0 && y+h <= 148 && alpha === 1));
  release.progress(.6);
  assert.notDeepEqual(frame(), full);
  release.progress(1);
  assert.equal(frame().length, 0);
  release.progress(0);
  assert.deepEqual(frame(), full);
  assemble.progress(0);
  assert.equal(frame().length, 0);
  assert(calls >= 6);
  assemble.kill();
  release.kill();
  total += entry.length + exit.length;
  console.log(name, entry.length, "in +", exit.length, "out");
}
assert.equal(total, 2000);
console.log(total, "distinct GSAP tweens verified in both directions");
