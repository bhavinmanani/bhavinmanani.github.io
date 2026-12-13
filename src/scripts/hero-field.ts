/**
 * Hero contour field (docs/05 I-18, docs/03 §10.1): iso-lines of a slowly drifting scalar
 * field, like a density/contour plot.
 *
 * - Drifts for 5 s after load (tapering to a stop), then only moves while a fine pointer moves
 *   over the hero, settling 2.5 s after the last pointer event (WCAG 2.2.2 Pause, Stop, Hide).
 * - ~30 fps while active; paused off-screen and in background tabs.
 * - One static frame under prefers-reduced-motion. Purely decorative (aria-hidden canvas).
 */
const CELL = 14;
const LEVELS = [0.18, 0.3, 0.42, 0.54, 0.66, 0.78, 0.9, 1.02];
const AUTO_MS = 5000;
const MOVE_MS = 1200;
const SETTLE_MS = 2500;
const FRAME_MS = 33;

/** Marching-squares segments per case; edges: 0 top, 1 right, 2 bottom, 3 left. */
const CASES: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
  [],
  [[3, 2]],
  [[2, 1]],
  [[3, 1]],
  [[0, 1]],
  [
    [3, 0],
    [2, 1],
  ],
  [[0, 2]],
  [[3, 0]],
  [[3, 0]],
  [[0, 2]],
  [
    [0, 1],
    [3, 2],
  ],
  [[0, 1]],
  [[3, 1]],
  [[2, 1]],
  [[3, 2]],
  [],
];

interface Blob {
  px: number;
  py: number;
  sx: number;
  sy: number;
  r: number;
  a: number;
}

const BLOBS: Blob[] = [0.7, 2.1, 4.0, 5.3, 1.4].map((seed, i) => ({
  px: seed,
  py: seed * 1.7 + i,
  sx: 0.000045 + i * 0.000011,
  sy: 0.00004 + i * 0.000009,
  r: 0.22 + (i % 3) * 0.08,
  a: 0.55 + (i % 2) * 0.25,
}));

export function initHeroField(): void {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-hero-field]');
  const ctx = canvas?.getContext('2d');
  const hero = canvas?.parentElement;
  if (!canvas || !ctx || !hero) return;

  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let values = new Float32Array(0);
  let lineColor = '#6f9bf2';
  let endColor = '#d4ff24';
  let running = false;
  let visible = true;
  let last = 0;
  let simTime = 12000; // same starting frame as the static (reduced-motion) version
  const autoEnd = performance.now() + AUTO_MS;
  let lastMove = -Infinity;
  let lastPointer = -Infinity;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0 };

  const resize = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = hero.clientWidth;
    height = hero.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(width / CELL) + 1;
    rows = Math.ceil(height / CELL) + 1;
    values = new Float32Array(cols * rows);
  };

  const readColors = () => {
    const styles = getComputedStyle(root);
    lineColor = styles.getPropertyValue('--color-accent').trim() || lineColor;
    endColor = styles.getPropertyValue('--color-pop-line').trim() || endColor;
  };

  const sample = (t: number) => {
    const span = Math.max(width, height);
    const blobs = BLOBS.map((b) => ({
      x: width * (0.55 + 0.42 * Math.sin(b.px + t * b.sx)),
      y: height * (0.5 + 0.45 * Math.cos(b.py + t * b.sy)),
      r2: (b.r * span) ** 2,
      a: b.a,
    }));
    pointer.x += (pointer.tx - pointer.x) * 0.08;
    pointer.y += (pointer.ty - pointer.y) * 0.08;
    pointer.s += (pointer.ts - pointer.s) * 0.05;
    const pr2 = 140 * 140;
    for (let j = 0; j < rows; j++) {
      const y = j * CELL;
      for (let i = 0; i < cols; i++) {
        const x = i * CELL;
        let v = 0;
        for (const b of blobs) {
          const dx = x - b.x;
          const dy = y - b.y;
          v += b.a * Math.exp(-(dx * dx + dy * dy) / b.r2);
        }
        if (pointer.s > 0.01) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          v += 0.35 * pointer.s * Math.exp(-(dx * dx + dy * dy) / pr2);
        }
        values[j * cols + i] = v;
      }
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const gradient = ctx.createLinearGradient(width * 0.1, 0, width * 0.9, height);
    gradient.addColorStop(0, lineColor);
    gradient.addColorStop(0.45, lineColor);
    gradient.addColorStop(1, endColor);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1;
    const at = (i: number, j: number) => values[j * cols + i] ?? 0;

    LEVELS.forEach((level, li) => {
      ctx.globalAlpha = 0.12 + li * 0.045;
      ctx.beginPath();
      for (let j = 0; j < rows - 1; j++) {
        for (let i = 0; i < cols - 1; i++) {
          const a = at(i, j);
          const b = at(i + 1, j);
          const c = at(i + 1, j + 1);
          const d = at(i, j + 1);
          const index =
            (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0);
          const segments = CASES[index];
          if (!segments?.length) continue;
          const x0 = i * CELL;
          const y0 = j * CELL;
          const point = (edge: number): [number, number] => {
            switch (edge) {
              case 0:
                return [x0 + (CELL * (level - a)) / (b - a), y0];
              case 1:
                return [x0 + CELL, y0 + (CELL * (level - b)) / (c - b)];
              case 2:
                return [x0 + (CELL * (level - d)) / (c - d), y0 + CELL];
              default:
                return [x0, y0 + (CELL * (level - a)) / (d - a)];
            }
          };
          for (const [e1, e2] of segments) {
            const [x1, y1] = point(e1);
            const [x2, y2] = point(e2);
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
          }
        }
      }
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
  };

  /** 1 during the first 5 s (tapering in the last second) and while the pointer moves. */
  const speedAt = (now: number) =>
    Math.max(Math.min(1, (autoEnd - now) / 1000), Math.min(1, (lastMove + MOVE_MS - now) / 400), 0);

  const frame = (now: number) => {
    if (!running) return;
    if (now - last > FRAME_MS) {
      const dt = Math.min(50, now - (last || now));
      last = now;
      simTime += dt * speedAt(now);
      sample(simTime);
      draw();
    }
    if (speedAt(now) > 0 || now - lastPointer < SETTLE_MS) requestAnimationFrame(frame);
    else stop();
  };

  const start = () => {
    if (running || reduceMotion.matches || !visible || document.hidden) return;
    running = true;
    requestAnimationFrame(frame);
  };

  function stop() {
    running = false;
    last = 0;
  }

  const drawStill = () => {
    sample(simTime);
    draw();
  };

  resize();
  readColors();
  drawStill();
  start();

  // Resize on the next frame and only when the size really changed; resizing the canvas
  // inside the observer callback triggers "ResizeObserver loop" warnings in WebKit.
  let pendingResize = 0;
  new ResizeObserver(() => {
    cancelAnimationFrame(pendingResize);
    pendingResize = requestAnimationFrame(() => {
      if (hero.clientWidth === width && hero.clientHeight === height) return;
      resize();
      drawStill();
    });
  }).observe(hero);
  new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    if (visible) start();
    else stop();
  }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  reduceMotion.addEventListener('change', () => {
    stop();
    drawStill();
    start();
  });
  // Redraw in the new colours when the theme changes.
  new MutationObserver(() => {
    readColors();
    if (!running) drawStill();
  }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  if (finePointer.matches) {
    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
      if (pointer.s < 0.01) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.ts = 1;
      lastMove = lastPointer = performance.now();
      start();
    });
    hero.addEventListener('pointerleave', () => {
      pointer.ts = 0;
      lastPointer = performance.now();
      start();
    });
  }
}
