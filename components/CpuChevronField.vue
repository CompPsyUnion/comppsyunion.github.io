<template>
  <canvas ref="canvas" class="cpu-field" aria-hidden="true"></canvas>
</template>

<script setup lang="ts">
/**
 * Chevron / triangle field — the site's signature motion.
 *
 * 14–44 yellow glyphs (`<`, `>`, play triangles, hollow squares) drift at
 * ≤ 18 px/s with ≤ 6 °/s rotation and wrap at the edges, plus ≤ 12 faint
 * "code-rain" columns (mono 0 1 < >, alpha 0.05). Glyphs are drawn as paths,
 * never text, so the field never waits for a web font.
 *
 * Client-only by contract: the parent renders this inside <ClientOnly> with a
 * static SVG fallback. Colours come from the CSS tokens --cpu-field-bg /
 * --cpu-field-glyph and are re-read when `data-color-mode` changes. DPR is
 * capped at 2; the loop pauses when the tab is hidden or the canvas leaves the
 * viewport; under prefers-reduced-motion one static frame is drawn and kept
 * in sync with resize / colour changes only.
 */
import { onBeforeUnmount, onMounted, ref, watch } from "vue";

interface Glyph {
  x: number;
  y: number;
  size: number;
  kind: 0 | 1 | 2 | 3;
  /** alpha before the legibility zone is applied (0.08–0.45) */
  base: number;
  alpha: number;
  vx: number;
  vy: number;
  rot: number;
  spin: number;
}

interface RainColumn {
  x: number;
  y: number;
  speed: number;
  cell: number;
  chars: string[];
}

interface Props {
  /** px² of hero area per glyph (lower = denser). */
  density?: number;
  minGlyphs?: number;
  maxGlyphs?: number;
}

const props = withDefaults(defineProps<Props>(), {
  density: 38000,
  minGlyphs: 14,
  maxGlyphs: 44,
});

const MAX_SPEED = 18; // px / s
const MAX_SPIN = 6; // ° / s
const WRAP = 30; // px beyond the edge before a glyph re-enters on the other side
const RAIN_CHARS = ["0", "1", "<", ">"];

const canvas = ref<HTMLCanvasElement | null>(null);
const reduced = useReducedMotion();

let raf = 0;
let last = 0;
let width = 0;
let height = 0;
let dpr = 1;
let glyphs: Glyph[] = [];
let rain: RainColumn[] = [];
let bg = "#0b0c11";
let fg = "#f7d447";
let running = false;
let inView = true;
let resizeObserver: ResizeObserver | null = null;
let mutationObserver: MutationObserver | null = null;
let viewObserver: IntersectionObserver | null = null;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function readColours() {
  const cs = getComputedStyle(document.documentElement);
  bg = cs.getPropertyValue("--cpu-field-bg").trim() || "#0b0c11";
  fg = cs.getPropertyValue("--cpu-field-glyph").trim() || "#f7d447";
}

/** Glyphs behind the copy are dimmed so the text column stays legible. */
function zoneAlpha(x: number, y: number): number {
  if (width < 768) return 0.45;
  const left = x < width * 0.55;
  if (!left) return 1;
  return y < height * 0.55 ? 0.3 : 0.55;
}

function seed() {
  const count = Math.round((width * height) / props.density);
  const n = Math.min(props.maxGlyphs, Math.max(props.minGlyphs, count));
  glyphs = Array.from({ length: n }, () => {
    const x = rand(0, width);
    const y = rand(0, height);
    const angle = rand(0, Math.PI * 2);
    const speed = rand(4, MAX_SPEED);
    const base = rand(0.08, 0.45);
    return {
      x,
      y,
      size: rand(10, 28),
      kind: Math.floor(Math.random() * 4) as Glyph["kind"],
      base,
      alpha: base * zoneAlpha(x, y),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      rot: rand(0, Math.PI * 2),
      spin: rand(-MAX_SPIN, MAX_SPIN) * (Math.PI / 180),
    };
  });

  const columns = width < 768 ? 4 : Math.min(12, Math.round(width / 130));
  const startX = width < 768 ? 0 : width * 0.5;
  rain = Array.from({ length: columns }, (_, i) => {
    const chars = Array.from(
      { length: Math.round(rand(6, 14)) },
      // The index is always in range; the fallback only satisfies noUncheckedIndexedAccess.
      () => RAIN_CHARS[Math.floor(Math.random() * RAIN_CHARS.length)] ?? "0",
    );
    return {
      x: startX + ((width - startX) / columns) * (i + 0.5),
      y: rand(-height, 0),
      speed: rand(8, 12),
      cell: 14,
      chars,
    };
  });
}

/** Size the backing store to the parent box (DPR ≤ 2) and re-seed proportionally. */
function size() {
  const el = canvas.value;
  const parent = el?.parentElement;
  if (!el || !parent) return;
  const rect = parent.getBoundingClientRect();
  const oldW = width;
  const oldH = height;
  width = Math.max(1, Math.round(rect.width));
  height = Math.max(1, Math.round(rect.height));
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  el.width = Math.round(width * dpr);
  el.height = Math.round(height * dpr);
  el.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);

  if (oldW > 0 && oldH > 0 && glyphs.length) {
    for (const g of glyphs) {
      g.x = (g.x / oldW) * width;
      g.y = (g.y / oldH) * height;
      g.alpha = g.base * zoneAlpha(g.x, g.y);
    }
    for (const c of rain) c.x = Math.min(c.x, width - 10);
  } else {
    seed();
  }
  if (reduced.value) draw(0);
}

function drawGlyph(ctx: CanvasRenderingContext2D, g: Glyph) {
  const s = g.size;
  ctx.save();
  ctx.translate(g.x, g.y);
  ctx.rotate(g.rot);
  ctx.globalAlpha = g.alpha;
  ctx.strokeStyle = fg;
  ctx.fillStyle = fg;
  ctx.lineCap = "square";
  ctx.lineJoin = "miter";
  if (g.kind === 2) {
    // play triangle ▶
    ctx.beginPath();
    ctx.moveTo(-0.4 * s, -0.5 * s);
    ctx.lineTo(0.5 * s, 0);
    ctx.lineTo(-0.4 * s, 0.5 * s);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.lineWidth = Math.max(2, s * 0.18);
    ctx.beginPath();
    if (g.kind === 3) {
      // hollow square
      ctx.rect(-0.4 * s, -0.4 * s, 0.8 * s, 0.8 * s);
    } else {
      // chevrons < and >
      const dir = g.kind === 0 ? 1 : -1;
      ctx.moveTo(dir * 0.35 * s, -0.5 * s);
      ctx.lineTo(dir * -0.25 * s, 0);
      ctx.lineTo(dir * 0.35 * s, 0.5 * s);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function draw(dt: number) {
  const ctx = canvas.value?.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  for (const g of glyphs) {
    g.x += g.vx * dt;
    g.y += g.vy * dt;
    g.rot += g.spin * dt;
    if (g.x < -WRAP) g.x = width + WRAP;
    else if (g.x > width + WRAP) g.x = -WRAP;
    if (g.y < -WRAP) g.y = height + WRAP;
    else if (g.y > height + WRAP) g.y = -WRAP;
    drawGlyph(ctx, g);
  }

  if (rain.length) {
    ctx.save();
    ctx.globalAlpha = 0.05;
    ctx.fillStyle = fg;
    ctx.font =
      '12px "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace';
    ctx.textBaseline = "top";
    for (const c of rain) {
      c.y += c.speed * dt;
      const total = c.chars.length * c.cell;
      if (c.y - total > height) c.y = -total - rand(0, height * 0.5);
      for (let i = 0; i < c.chars.length; i++) {
        const y = c.y - i * c.cell;
        if (y < -c.cell || y > height) continue;
        ctx.fillText(c.chars[i] ?? "", c.x, y);
      }
    }
    ctx.restore();
  }
}

function loop(ts: number) {
  const dt = Math.min(32, ts - last || 16) / 1000;
  last = ts;
  draw(dt);
  raf = requestAnimationFrame(loop);
}

function start() {
  if (running || reduced.value || !inView || document.hidden) return;
  running = true;
  last = 0;
  raf = requestAnimationFrame(loop);
}

function stop() {
  running = false;
  cancelAnimationFrame(raf);
}

function onVisibility() {
  if (document.hidden) stop();
  else start();
}

onMounted(() => {
  readColours();
  size();

  if (typeof ResizeObserver !== "undefined" && canvas.value?.parentElement) {
    resizeObserver = new ResizeObserver(() => size());
    resizeObserver.observe(canvas.value.parentElement);
  }

  if (typeof IntersectionObserver !== "undefined" && canvas.value) {
    viewObserver = new IntersectionObserver((entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      if (inView) start();
      else stop();
    });
    viewObserver.observe(canvas.value);
  }

  mutationObserver = new MutationObserver(() => {
    readColours();
    if (reduced.value) draw(0);
  });
  mutationObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-color-mode"],
  });

  document.addEventListener("visibilitychange", onVisibility);

  if (reduced.value) draw(0);
  else start();
});

// OS preference flipped while the page is open: switch between loop and static frame.
watch(reduced, (value) => {
  if (value) {
    stop();
    draw(0);
  } else {
    start();
  }
});

onBeforeUnmount(() => {
  stop();
  document.removeEventListener("visibilitychange", onVisibility);
  resizeObserver?.disconnect();
  mutationObserver?.disconnect();
  viewObserver?.disconnect();
});
</script>

<style scoped>
.cpu-field {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}
</style>
