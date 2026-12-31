// Run after npm run build, with jsdom and TypeScript available as in check-gsap-illustrations.cjs.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const deps = name => require(process.env.PORTFOLIO_TEST_DEPS ? path.join(process.env.PORTFOLIO_TEST_DEPS, name) : name);
const { JSDOM } = deps("jsdom");
const ts = deps("typescript");
const dom = new JSDOM(fs.readFileSync(path.resolve(__dirname, "../.next/server/app/index.html"), "utf8"), {
  url: "https://portfolio.test/", pretendToBeVisual: true,
});
const { window } = dom;
for (const key of ["window", "document", "HTMLElement", "Element", "SVGElement", "Node", "NodeList", "getComputedStyle", "requestAnimationFrame", "cancelAnimationFrame"]) {
  global[key] = window[key];
}
window.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {} });
window.scrollTo = () => {};
require.extensions[".ts"] = (module, filename) => {
  const js = ts.transpileModule(fs.readFileSync(filename, "utf8"), { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
  }}).outputText;
  module._compile(js, filename);
};
// Let Node exit when the synchronous checks finish even if a library has a poll timer.
const interval = global.setInterval;
global.setInterval = (...args) => interval(...args).unref();
const { gsap, ScrollTrigger } = require("../app/gsap.ts");
const { sequences, buildEntrance } = require("../app/content-motion.ts");
try {
  for (const compact of [true, false]) {
    const counts = {};
    const unique = new Set();
    for (const scope of document.querySelectorAll("main > section, #portfolio-footer")) {
      let total = 0;
      for (const group of sequences(scope)) {
        const before = group.trigger.textContent;
        const { timeline, dispose } = buildEntrance(group, compact);
        const tweens = timeline.getChildren(true, true, false);
        assert(tweens.length > 0, group.trigger.outerHTML.slice(0,150));
        for (const tween of tweens) {
          assert.equal(tween.targets().length, 1);
          const [target] = tween.targets();
          assert(target.isConnected && scope.contains(target));
          assert(!target.closest("canvas, .pixel-art, .meadow-sky, .studio-head, [hidden]"));
          assert(tween.duration() > 0 && !tween.repeat());
          unique.add(target);
        }
        const first = tweens[0].targets()[0];
        timeline.time(tweens[0].startTime() + .18);
        assert(first.style.transform && Number(first.style.opacity) > 0 && Number(first.style.opacity) < 1);
        timeline.progress(1);
        dispose();
        assert.equal(group.trigger.textContent, before);
        total += tweens.length;
      }
      counts[scope.id] = total;
    }
    assert.equal(document.querySelectorAll(".motion-glyph,.motion-token").length, 0);
    const total = Object.values(counts).reduce((n, count) => n + count, 0);
    console.log(compact ? "Phone" : "Desktop", counts, total, "tweens on", unique.size, "targets");
    assert.equal(total, 2000);
    assert.equal(unique.size, 1000);
  }
} finally {
  ScrollTrigger.disable();
  gsap.ticker.sleep();
  window.close();
  global.setInterval = interval;
}
