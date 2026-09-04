import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

// Renders the same cyclic cellular automaton (same rule, palette, and
// diagonal composition as CellularCanvas.jsx) into a static og-image.png.
// Zero dependencies: PNG = deflateSync over filtered scanlines.
// Preview knobs (env): OG_CELL, OG_THRESHOLD, OG_PAPER_MIX, OG_TICKS,
// OG_SEED, OG_OUT — e.g. OG_PAPER_MIX=0.72 OG_OUT=/tmp/ghost.png npm run og

const env = (name, fallback) =>
  process.env[name] !== undefined ? Number(process.env[name]) : fallback;

const W = 1200;
const H = 630;
const CELL = env('OG_CELL', 3);
const STATES = 14;
const RADIUS = env('OG_RADIUS', 2);
const THRESHOLD = env('OG_THRESHOLD', 1);
const PAPER_MIX = env('OG_PAPER_MIX', 0);
const TICKS = env('OG_TICKS', 300);
const SEED = env('OG_SEED', 20260904);

const ANCHORS = [
  [246, 243, 234], // paper
  [224, 211, 180], // sand
  [38, 34, 30], // ink
  [92, 43, 82], // plum
  [200, 55, 165], // magenta
  [235, 167, 205], // rose
];

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const PAPER = [246, 243, 234];

const mulberry32 = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const buildPalette = () => {
  const palette = [];
  for (let s = 0; s < STATES; s += 1) {
    const t = (s / STATES) * ANCHORS.length;
    const i = Math.floor(t);
    const f = t - i;
    const ease = (1 - Math.cos(Math.PI * f)) / 2;
    const a = ANCHORS[i];
    const b = ANCHORS[(i + 1) % ANCHORS.length];
    const raw = [
      a[0] + (b[0] - a[0]) * ease,
      a[1] + (b[1] - a[1]) * ease,
      a[2] + (b[2] - a[2]) * ease,
    ];
    palette.push([
      Math.round(raw[0] + (PAPER[0] - raw[0]) * PAPER_MIX),
      Math.round(raw[1] + (PAPER[1] - raw[1]) * PAPER_MIX),
      Math.round(raw[2] + (PAPER[2] - raw[2]) * PAPER_MIX),
    ]);
  }
  return palette;
};

const gw = Math.ceil(W / CELL);
const gh = Math.ceil(H / CELL);
const random = mulberry32(SEED);
const palette = buildPalette();

let cur = new Uint8Array(gw * gh);
let next = new Uint8Array(gw * gh);
for (let i = 0; i < cur.length; i += 1) {
  cur[i] = Math.floor(random() * STATES);
}
const seeds = Math.max(6, Math.floor(cur.length / 2400));
for (let k = 0; k < seeds; k += 1) {
  const cx = Math.floor(random() * gw);
  const cy = Math.floor(random() * gh);
  const s0 = Math.floor(random() * STATES);
  for (let dy = -4; dy <= 4; dy += 1) {
    for (let dx = -4; dx <= 4; dx += 1) {
      const x = cx + dx;
      const y = cy + dy;
      if (x < 0 || y < 0 || x >= gw || y >= gh) continue;
      const d = Math.max(Math.abs(dx), Math.abs(dy));
      cur[y * gw + x] = (s0 + d) % STATES;
    }
  }
}

const tick = () => {
  for (let y = 0; y < gh; y += 1) {
    const row = y * gw;
    for (let x = 0; x < gw; x += 1) {
      const idx = row + x;
      const target = (cur[idx] + 1) % STATES;
      let excited = 0;
      for (let dy = -RADIUS; dy <= RADIUS; dy += 1) {
        const ny = y + dy;
        if (ny < 0 || ny >= gh) continue;
        const nrow = ny * gw;
        for (let dx = -RADIUS; dx <= RADIUS; dx += 1) {
          if (dx === 0 && dy === 0) continue;
          const nx = x + dx;
          if (nx < 0 || nx >= gw) continue;
          if (cur[nrow + nx] === target) {
            excited += 1;
            if (excited >= THRESHOLD) break;
          }
        }
        if (excited >= THRESHOLD) break;
      }
      next[idx] = excited >= THRESHOLD ? target : cur[idx];
    }
  }
  const tmp = cur;
  cur = next;
  next = tmp;
};

for (let i = 0; i < TICKS; i += 1) tick();

const line = 0.62 + 0.04 * Math.sin(2);
const pixels = Buffer.alloc(W * H * 3);
for (let py = 0; py < H; py += 1) {
  for (let px = 0; px < W; px += 1) {
    const gx = Math.floor(px / CELL);
    const gy = Math.floor(py / CELL);
    const u = (gx / gw + gy / gh) / 2;
    const jitter = (BAYER[gy % 4][gx % 4] + 0.5) / 16 - 0.5;
    const i = (py * W + px) * 3;
    if (u > line + jitter * 0.035) {
      const [r, g, b] = palette[cur[gy * gw + gx]];
      pixels[i] = r;
      pixels[i + 1] = g;
      pixels[i + 2] = b;
    } else {
      pixels[i] = PAPER[0];
      pixels[i + 1] = PAPER[1];
      pixels[i + 2] = PAPER[2];
    }
  }
}

const CRC_TABLE = new Int32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[n] = c;
}

const crc32 = (buf) => {
  let c = -1;
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ -1) >>> 0;
};

const chunk = (type, data) => {
  const out = Buffer.alloc(8 + data.length + 4);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 'ascii');
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
};

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 2; // color type: truecolor RGB
const stride = W * 3;
const raw = Buffer.alloc((stride + 1) * H);
for (let y = 0; y < H; y += 1) {
  raw[y * (stride + 1)] = 0; // filter: none
  pixels.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
}
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]);

const outPath =
  process.env.OG_OUT ||
  join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'og-image.png');
writeFileSync(outPath, png);
console.log(`wrote ${outPath} (${png.length} bytes)`);
