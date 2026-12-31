import { gsap } from "gsap";

// One character = one solid tile. Dots leave the page surface untouched.
export const ink = {
  B: "#337cf0", b: "#2155bb", s: "#88c9ff", n: "#153770",
  G: "#2cb46c", g: "#14734e", l: "#83e583",
  Y: "#ffcd32", y: "#df9212", W: "#ffffff", p: "#dcedff",
};

export const drawings = {
  hello: [
    ".............B...",
    ".....Y......BsB..",
    ".....Y.......B...",
    "....YYY..........",
    "...YYWYY.........",
    "..YYWWYYy........",
    "YYYYWYYYyyy......",
    "..YYYYYyy........",
    "...YYYyy.........",
    "....Yyy......G...",
    ".....y......GlG..",
    ".....y.....GlGGg.",
    "............GGg..",
    ".............g...",
  ],
  glint: [
    "......Y..........",
    ".....YYY.........",
    "......y....BB....",
    "............B....",
    "...........BBB...",
    "..........BssBB..",
    ".........BsWsBBb.",
    ".......BBssBBBbbb",
    ".........BBBBBb..",
    "...G......BBBb...",
    "..GlG......Bb....",
    ".GlGGg.....b.....",
    "..GGg............",
    "...g.............",
  ],
  house: [
    "......BB......",
    ".....BssB.GG..",
    "....BssBBBGg..",
    "...BssBBBBBg..",
    ".BssBBBppBBBb.",
    ".BssBBpWWpBBB.",
    "BssBBpWWWWpBBb",
    "bbbBpWWWWWWBbb",
    "..bpWWWWWWpb..",
    "..bWssWYYYpb..",
    "..bWBBWYYypb..",
    ".GbWWWWYyypbG.",
    "GlbppppYyypbGG",
    "gGGggggggggGGg",
  ],
  folder: [
    "..BBBBB.........",
    ".BsssssB........",
    ".BssssssBBBBBB..",
    ".BbbbbbbbbbbbbB.",
    ".BbWWWWWWWWWpbB.",
    ".BbWWWWWWWWWpbB.",
    ".BbbbbbbbbbbbbbB",
    "BYYYYYYYYYYYYYYy",
    "BYWWYYYYYYYYYYYy",
    "BYYYYYYYYYYYYYYy",
    "BYYYYYYYYYYYYYYy",
    ".Yyyyyyyyyyyyyy.",
  ],
  chip: [
    "....Y..Y..Y....",
    "....y..y..y....",
    "...GGGGGGGGG...",
    "..GlllllllllG..",
    "YyGlggggggglGyY",
    "..GgnnnnnnngG..",
    "..GgnWnnnWngG..",
    "YyGgnWnnnWngGyY",
    "..GgnnnnnnngG..",
    "..GgnnWWWnngG..",
    "YyGgggggggggGyY",
    "..GGGGGGGGGGg..",
    "...ggggggggg...",
    "....y..y..y....",
    "....Y..Y..Y....",
  ],
  cap: [
    "........BB........",
    "......BBssBB......",
    "....BBssssssBB....",
    "..BBsssBBsssssBB..",
    "BBsssBBYYBBBBsssBB",
    "bbBBBBBBBBBBBYYYbb",
    "..bbBBBBBBBBbb.Y..",
    "...bbbBBBBbbb..Y..",
    "...bBbbbbbBBb..Y..",
    "...bBBBBBBBBb..y..",
    "...bBBBBBBBBb.YYY.",
    "....bbBBBBbb..YyY.",
    "......bbbb....y.y.",
  ],
  sprout: [
    "..........GGGGG.",
    "........GGllllG.",
    ".......GllllGGG.",
    ".......GllGGGGg.",
    ".GGGG..GlGGGGg..",
    ".GlllGGGGgggg...",
    ".GGGllGGg.......",
    ".gGGGGGGg.......",
    "..gggggGg.......",
    ".......Gg.......",
    ".......Gg.......",
    "...YYYYYYYYYY...",
    "...YWWYYYYYYy...",
    "...yyyyyyyyyy...",
    "....YYYYYYYy....",
    "....YYYYYYYy....",
    "....yYYYYYyy....",
    ".....yyyyyy.....",
  ],
  letter: [
    ".........Y..........",
    "........YYY.........",
    ".........y..........",
    ".....BBBBBBBBBBBB...",
    "....BsWWWWWWWWWWsB..",
    "....BbsWWWWWWWWsbB..",
    ".ss.BpbssWWWWssbpB..",
    "....BppbbssssbbppB..",
    "sss.BppppbbbbppppB..",
    "....BpppssppsspppB..",
    ".ss.BpssppppppsspB..",
    "....BssppppppppssB..",
    ".....bbbbbbbbbbbb...",
  ],
};

export type Drawing = keyof typeof drawings;

export function isGreeting(name: Drawing) {
  return name === "hello" || name === "glint";
}

// All paths are in the icon's local pixel grid. The individual tiles arrive in
// reading order for the letter, from the pins in for the chip, etc.
function approach(name: Drawing, u: number, v: number, noise: number) {
  const dx = u * 2 - 1, dy = v * 2 - 1;
  const side = dx < 0 ? -1 : 1;
  switch (name) {
    case "hello":
    case "glint":
      return { order: Math.hypot(dx, dy) / 1.42, x: -dx * 6, y: -dy * 6, arc: 2 };
    case "house":
      return { order: v, x: dx * 4, y: -5 - 4 * noise, arc: 0 };
    case "folder":
      return { order: (u + v) / 2, x: -8 + 4 * v, y: 4 + 2 * noise, arc: 5 };
    case "chip":
      return { order: 1 - Math.max(Math.abs(dx), Math.abs(dy)),
        x: Math.abs(dx) >= Math.abs(dy) ? side * 8 : 0, y: Math.abs(dx) < Math.abs(dy) ? Math.sign(dy) * 8 : 0, arc: 0 };
    case "cap":
      return { order: (u + 1 - v) / 2, x: -5 * dy, y: 7 + 2 * dx, arc: 5 };
    case "sprout":
      return { order: 1 - v, x: -dx * 6, y: 9 - v * 6, arc: 1 };
    case "letter":
      return { order: 1 - u, x: -11 + noise * 2, y: 3 + v * 3, arc: 6 };
  }
}

export function createDrawing(name: Drawing, redraw: () => void) {
  const rows = drawings[name];
  const columns = rows[0].length;
  const greeting = isGreeting(name);
  const assemble = gsap.timeline({ paused: true, onUpdate: redraw });
  const release = gsap.timeline({ paused: true, onUpdate: redraw });
  const tiles = rows.flatMap((row, y) => Array.from(row, (key, x) => {
    if (key === ".") return;
    const u = x / (columns - 1), v = y / (rows.length - 1);
    const noise = ((x * 31 + y * 73 + x * y * 7) % 101) / 101;
    const path = approach(name, u, v, noise);
    const tile = {
      x: x - (columns - 1) / 2, y: y - (rows.length - 1) / 2,
      color: ink[key as keyof typeof ink], path, joined: 0, left: 0,
      drift: name === "letter" ? 11 : (u - .5) * 11 + noise * 4 - 2,
      rise: 3 + noise * 6,
    };
    assemble.to(tile, {
      joined: 1, duration: greeting ? .68 : .65,
      ease: greeting ? "back.out(1.65)" : "power2.out", lazy: false,
    }, (greeting ? .16 : 0) + path.order * .29 + noise * .09);
    release.to(tile, {
      left: 1, duration: .62, ease: "power1.inOut", lazy: false,
    }, (name === "letter" ? 1 - u : v) * .28 + noise * .1);
    return tile;
  }).filter(tile => tile !== undefined));

  function paint(ctx: CanvasRenderingContext2D) {
    const { width, height } = ctx.canvas;
    ctx.clearRect(0, 0, width, height);
    const unit = Math.min(width / (columns + 6), height / (rows.length + 6));
    for (const tile of tiles) {
      const { joined, left, path, x, y } = tile;
      const size = Math.min(1, joined) * (1 - left);
      if (size <= 0) continue;
      const cx = width / 2 + unit * (x + path.x * (1 - joined) + tile.drift * left);
      const cy = height / 2 + unit * (y + path.y * (1 - joined)
        - path.arc * 4 * joined * (1 - joined) - tile.rise * left);
      const half = unit * size / 2;
      // Retain subpixel travel, then snap both edges to close seams at rest.
      const aligned = joined === 1 && left === 0;
      const x0 = aligned ? Math.round(cx - half) : cx - half;
      const y0 = aligned ? Math.round(cy - half) : cy - half;
      ctx.fillStyle = tile.color;
      ctx.globalAlpha = Math.min(1, size * 1.5);
      ctx.fillRect(x0, y0,
        aligned ? Math.round(cx + half) - x0 : half * 2,
        aligned ? Math.round(cy + half) - y0 : half * 2);
    }
    ctx.globalAlpha = 1;
  }
  return { assemble, release, paint };
}
