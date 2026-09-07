// Generates the bundled crest silhouettes in assets/logos/ from the original
// artwork in assets/logos-original/ (which is never required by app code and
// therefore never bundled into the binary).
//
// Each crest becomes a two-tone silhouette: the outline shape of the original
// filled with its dominant color, plus one horizontal band in the most
// frequent contrasting color. Interior artwork, lettering and detail are
// discarded (interior holes are filled; only the largest connected shape is
// kept), so the output contains no third-party trademarked artwork — only a
// generic outline and a color scheme.
//
// Run: node scripts/silhouette-crests.mjs

import sharp from "sharp";
import { mkdirSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "assets", "logos-original");
const DST = path.join(ROOT, "assets", "logos");

const SIZE = 256;
const BAND_TOP = 96;
const BAND_BOTTOM = 160;
// masks covering less of the canvas than this are line art whose outline is
// still recognizable artwork — they fall back to a generic shield shape
const MIN_COVERAGE = 0.35;
const COLOR_DIST = (a, b) => Math.hypot(a.r - b.r, a.g - b.g, a.b - b.b);

const load = (file) =>
  sharp(file, { density: 300, limitInputPixels: false }).resize(SIZE, SIZE, {
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  });

/** Dominant color + most frequent color contrasting with it. */
async function palette(file) {
  const { data } = await load(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const bins = new Map();
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 200) continue;
    const key = `${data[i] >> 4},${data[i + 1] >> 4},${data[i + 2] >> 4}`;
    const e = bins.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    e.n++;
    e.r += data[i];
    e.g += data[i + 1];
    e.b += data[i + 2];
    bins.set(key, e);
  }
  const sorted = [...bins.values()]
    .map((e) => ({ n: e.n, c: { r: (e.r / e.n) | 0, g: (e.g / e.n) | 0, b: (e.b / e.n) | 0 } }))
    .sort((a, b) => b.n - a.n);
  if (!sorted.length) return { primary: { r: 128, g: 128, b: 128 }, secondary: null };
  const primary = sorted[0].c;
  const total = sorted.reduce((a, x) => a + x.n, 0);
  const contrasting = sorted.find((x) => COLOR_DIST(x.c, primary) > 90);
  const secondary = contrasting && contrasting.n / total > 0.08 ? contrasting.c : null;
  return { primary, secondary };
}

/** Keep the largest connected component and fill its interior holes. */
function postProcessMask(mask) {
  const N = SIZE * SIZE;
  const comp = new Int32Array(N).fill(-1);
  const sizes = [];
  const stack = [];
  for (let s = 0; s < N; s++) {
    if (!mask[s] || comp[s] !== -1) continue;
    const id = sizes.length;
    let size = 0;
    stack.push(s);
    comp[s] = id;
    while (stack.length) {
      const p = stack.pop();
      size++;
      const x = p % SIZE;
      if (x > 0 && mask[p - 1] && comp[p - 1] === -1) (comp[p - 1] = id), stack.push(p - 1);
      if (x < SIZE - 1 && mask[p + 1] && comp[p + 1] === -1) (comp[p + 1] = id), stack.push(p + 1);
      if (p >= SIZE && mask[p - SIZE] && comp[p - SIZE] === -1) (comp[p - SIZE] = id), stack.push(p - SIZE);
      if (p < N - SIZE && mask[p + SIZE] && comp[p + SIZE] === -1) (comp[p + SIZE] = id), stack.push(p + SIZE);
    }
    sizes.push(size);
  }
  if (!sizes.length) return mask;
  const largest = sizes.indexOf(Math.max(...sizes));
  const out = new Uint8Array(N);
  for (let p = 0; p < N; p++) out[p] = comp[p] === largest ? 255 : 0;
  // flood the empty region connected to the border; anything unreached is a hole
  const outside = new Uint8Array(N);
  for (let x = 0; x < SIZE; x++) stack.push(x, N - SIZE + x);
  for (let y = 0; y < SIZE; y++) stack.push(y * SIZE, y * SIZE + SIZE - 1);
  while (stack.length) {
    const p = stack.pop();
    if (out[p] || outside[p]) continue;
    outside[p] = 1;
    const x = p % SIZE;
    if (x > 0) stack.push(p - 1);
    if (x < SIZE - 1) stack.push(p + 1);
    if (p >= SIZE) stack.push(p - SIZE);
    if (p < N - SIZE) stack.push(p + SIZE);
  }
  for (let p = 0; p < N; p++) if (!out[p] && !outside[p]) out[p] = 255;
  return out;
}

const GENERIC_SHIELD = Buffer.from(
  `<svg width="${SIZE}" height="${SIZE}"><path d="M128 14 L232 46 V126 C232 192 188 230 128 246 C68 230 24 192 24 126 V46 Z" fill="#fff"/></svg>`,
);

async function genericShieldMask() {
  return sharp(GENERIC_SHIELD)
    .resize(SIZE, SIZE)
    .ensureAlpha()
    .extractChannel("alpha")
    .threshold(32)
    .raw()
    .toBuffer();
}

async function silhouette(srcFile, dstFile) {
  const { primary, secondary } = await palette(srcFile);
  const rawMask = await load(srcFile).ensureAlpha().extractChannel("alpha").threshold(32).raw().toBuffer();
  let mask = postProcessMask(rawMask);
  let coverage = 0;
  for (const v of mask) if (v) coverage++;
  coverage /= mask.length;
  let fallback = false;
  if (coverage < MIN_COVERAGE) {
    mask = await genericShieldMask();
    fallback = true;
  }
  // feather the hard mask edge (blur promotes 1-channel raw to 3 — force b-w)
  const alpha = await sharp(Buffer.from(mask), { raw: { width: SIZE, height: SIZE, channels: 1 } })
    .blur(0.4)
    .toColourspace("b-w")
    .raw()
    .toBuffer();
  const px = Buffer.alloc(SIZE * SIZE * 4);
  for (let y = 0; y < SIZE; y++) {
    const inBand = secondary && y >= BAND_TOP && y < BAND_BOTTOM;
    for (let x = 0; x < SIZE; x++) {
      const i = (y * SIZE + x) * 4;
      const c = inBand ? secondary : primary;
      px[i] = c.r;
      px[i + 1] = c.g;
      px[i + 2] = c.b;
      px[i + 3] = alpha[y * SIZE + x];
    }
  }
  await sharp(px, { raw: { width: SIZE, height: SIZE, channels: 4 } })
    .png({ palette: true })
    .toFile(dstFile);
  return fallback;
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (/\.(png|svg)$/i.test(name)) yield p;
  }
}

let done = 0;
let fallbacks = 0;
const failures = [];
for (const src of walk(SRC)) {
  const rel = path.relative(SRC, src).replace(/\.svg$/i, ".png");
  const dst = path.join(DST, rel);
  mkdirSync(path.dirname(dst), { recursive: true });
  try {
    if (await silhouette(src, dst)) fallbacks++;
    done++;
  } catch (err) {
    failures.push(`${rel}: ${err.message}`);
  }
}
console.log(`generated ${done} silhouettes (${fallbacks} generic-shield fallbacks)`);
if (failures.length) {
  console.error(`FAILED (${failures.length}):\n` + failures.join("\n"));
  process.exit(1);
}
