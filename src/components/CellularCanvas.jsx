import { useEffect, useRef } from 'react';

// Cyclic cellular automaton rendered as fine-grain riso texture behind
// the hero. Radius-2 / threshold-1 regime: with 24 neighbors, "some
// neighbor holds state i+1" is almost always true, so the field advances
// in lockstep — a calm, churning confetti texture that never organizes
// into distinct spirals. Chosen deliberately (user review): the canonical
// R=1 spiral maze (see git history) was correct but too loud for the page.
const CELL = 3;
const STATES = 14;
const RADIUS = 2;
const TICK_MS = 83;

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const ANCHORS = [
  [246, 243, 234], // paper
  [224, 211, 180], // sand
  [38, 34, 30], // ink
  [92, 43, 82], // plum
  [200, 55, 165], // magenta
  [235, 167, 205], // rose
];

const buildPalette = () => {
  const palette = new Uint8Array(STATES * 3);
  for (let s = 0; s < STATES; s += 1) {
    const t = (s / STATES) * ANCHORS.length;
    const i = Math.floor(t);
    const f = t - i;
    const ease = (1 - Math.cos(Math.PI * f)) / 2;
    const a = ANCHORS[i];
    const b = ANCHORS[(i + 1) % ANCHORS.length];
    palette[s * 3] = a[0] + (b[0] - a[0]) * ease;
    palette[s * 3 + 1] = a[1] + (b[1] - a[1]) * ease;
    palette[s * 3 + 2] = a[2] + (b[2] - a[2]) * ease;
  }
  return palette;
};

const CellularCanvas = ({ className }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof canvas.getContext !== 'function') {
      return undefined;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const buf = document.createElement('canvas');
    const bctx = buf.getContext('2d');
    if (!bctx) return undefined;

    const reducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const palette = buildPalette();

    let gw = 0;
    let gh = 0;
    let cur = null;
    let next = null;
    let disposed = false;
    let visible = true;
    let lastTime = 0;
    let lastTick = 0;
    let rafId = 0;

    const initGrid = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return false;
      const nw = Math.max(2, Math.ceil(w / CELL));
      const nh = Math.max(2, Math.ceil(h / CELL));
      if (nw === gw && nh === gh && cur) return false;
      gw = nw;
      gh = nh;
      const size = gw * gh;
      cur = new Uint8Array(size);
      next = new Uint8Array(size);
      for (let i = 0; i < size; i += 1) {
        cur[i] = Math.floor(Math.random() * STATES);
      }
      // Seed concentric target waves for a bit of large-scale structure.
      const seeds = Math.max(6, Math.floor(size / 2400));
      for (let k = 0; k < seeds; k += 1) {
        const cx = Math.floor(Math.random() * gw);
        const cy = Math.floor(Math.random() * gh);
        const s0 = Math.floor(Math.random() * STATES);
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
      return true;
    };

    const tick = () => {
      for (let y = 0; y < gh; y += 1) {
        const row = y * gw;
        for (let x = 0; x < gw; x += 1) {
          const idx = row + x;
          const target = (cur[idx] + 1) % STATES;
          let excited = false;
          for (let dy = -RADIUS; dy <= RADIUS && !excited; dy += 1) {
            const ny = y + dy;
            if (ny < 0 || ny >= gh) continue;
            const nrow = ny * gw;
            for (let dx = -RADIUS; dx <= RADIUS; dx += 1) {
              if (dx === 0 && dy === 0) continue;
              const nx = x + dx;
              if (nx < 0 || nx >= gw) continue;
              if (cur[nrow + nx] === target) {
                excited = true;
                break;
              }
            }
          }
          next[idx] = excited ? target : cur[idx];
        }
      }
      const tmp = cur;
      cur = next;
      next = tmp;
    };

    const paint = (time) => {
      if (!gw) return;
      buf.width = gw;
      buf.height = gh;
      const image = bctx.createImageData(gw, gh);
      const data = image.data;
      const line =
        0.62 + 0.05 * Math.sin(time / 9000) + 0.04 * Math.sin(time / 3700 + 2);
      for (let y = 0; y < gh; y += 1) {
        const row = y * gw;
        for (let x = 0; x < gw; x += 1) {
          const idx = row + x;
          const u = (x / gw + y / gh) / 2;
          const jitter = (BAYER[y % 4][x % 4] + 0.5) / 16 - 0.5;
          if (u > line + jitter * 0.035) {
            const s = cur[idx] * 3;
            const i4 = idx * 4;
            data[i4] = palette[s];
            data[i4 + 1] = palette[s + 1];
            data[i4 + 2] = palette[s + 2];
            data[i4 + 3] = 255;
          }
        }
      }
      bctx.putImageData(image, 0, 0);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(canvas.clientWidth * dpr)) {
        canvas.width = Math.round(canvas.clientWidth * dpr);
      }
      if (canvas.height !== Math.round(canvas.clientHeight * dpr)) {
        canvas.height = Math.round(canvas.clientHeight * dpr);
      }
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(buf, 0, 0, gw, gh, 0, 0, canvas.width, canvas.height);
    };

    const warmUp = (ticks) => {
      for (let i = 0; i < ticks; i += 1) tick();
    };

    const start = () => {
      if (!initGrid()) return;
      warmUp(reducedMotion ? 300 : 70);
      lastTick = 0;
      paint(0);
    };

    const onResize = () => {
      if (initGrid()) {
        warmUp(reducedMotion ? 300 : 40);
      }
      paint(0);
    };

    if (reducedMotion) {
      start();
    } else {
      const loop = (time) => {
        if (disposed) return;
        lastTime = time;
        if (visible) {
          if (!gw) {
            start();
          } else if (time - lastTick >= TICK_MS) {
            lastTick = time;
            tick();
            paint(time);
          }
        }
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    if (reducedMotion) {
      if (typeof ResizeObserver !== 'undefined') {
        const observer = new ResizeObserver(onResize);
        observer.observe(canvas);
        return () => {
          disposed = true;
          observer.disconnect();
        };
      }
      window.addEventListener('resize', onResize);
      return () => {
        disposed = true;
        window.removeEventListener('resize', onResize);
      };
    }

    const cleanups = [
      () => {
        disposed = true;
        window.cancelAnimationFrame(rafId);
      },
    ];

    if (typeof ResizeObserver !== 'undefined') {
      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(canvas);
      cleanups.push(() => resizeObserver.disconnect());
    } else {
      window.addEventListener('resize', onResize);
      cleanups.push(() => window.removeEventListener('resize', onResize));
    }

    if (typeof IntersectionObserver !== 'undefined') {
      const visibilityObserver = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible) paint(lastTime);
      });
      visibilityObserver.observe(canvas);
      cleanups.push(() => visibilityObserver.disconnect());
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};

export default CellularCanvas;
