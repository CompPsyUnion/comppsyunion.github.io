<template>
  <span
    ref="el"
    class="cpu-word"
    :class="[`cpu-word--${size}`, { 'cpu-word--on': on, 'cpu-word--cjk': cjk }]"
    :style="vars"
    :aria-hidden="ariaHidden ? 'true' : undefined"
  >
    <span class="cpu-word__stack">
      <span class="cpu-word__outline">{{ word }}</span>
      <span class="cpu-word__fill">{{ word }}</span>
      <span v-if="glitch" class="cpu-word__glitch" :data-word="word"></span>
    </span>
    <span v-if="caret" class="cpu-caret"></span>
  </span>
</template>

<script setup lang="ts">
/**
 * The brand's mega word: an outlined display word (yellow stroke on black,
 * ink stroke on yellow) whose solid fill wipes in from the left once it is
 * on screen. `trigger="mount"` flips it right after mount (hero);
 * `trigger="visible"` waits for an IntersectionObserver hit (stats, JOIN).
 * Reduced motion shows the fill immediately (CSS + JS).
 *
 * The two text spans are stacked copies — mark the component `aria-hidden`
 * and provide the readable text next to it (an sr-only span or a heading).
 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

interface Props {
  word: string;
  size?: "hero" | "section" | "stat";
  /** Stroke colour of the outline (CSS colour). Default: brand yellow. */
  stroke?: string;
  /** Fill colour of the solid layer. Default: brand yellow. */
  fill?: string;
  /** Surface colour behind the word (CSS colour). CJK words draw their outline
   *  with text-shadow and need it for the glyph interior; ignored for Latin. */
  bg?: string;
  /** Block caret blinking after the word. */
  caret?: boolean;
  /** Periodic "shear" glitch slices (hero only). */
  glitch?: boolean;
  trigger?: "mount" | "visible";
  ariaHidden?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: "hero",
  stroke: undefined,
  fill: undefined,
  bg: undefined,
  caret: false,
  glitch: false,
  trigger: "visible",
  ariaHidden: true,
});

const el = ref<HTMLElement | null>(null);
const on = ref(false);
const reduced = useReducedMotion();
let observer: IntersectionObserver | null = null;
let raf = 0;

// CJK words get the text-shadow outline (see styles/_theme.css)
const CJK = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;
const cjk = computed(() => CJK.test(props.word));

const vars = computed(() => ({
  "--word-stroke": props.stroke,
  "--word-fill": props.fill,
  "--word-bg": props.bg,
}));

onMounted(() => {
  if (reduced.value) {
    on.value = true;
    return;
  }
  if (props.trigger === "mount") {
    raf = requestAnimationFrame(() => {
      on.value = true;
    });
    return;
  }
  if (typeof IntersectionObserver === "undefined" || !el.value) {
    on.value = true;
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        on.value = true;
        observer?.disconnect();
        observer = null;
      }
    },
    { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
  );
  observer.observe(el.value);
});

// OS preference flipped while the page is open: never leave the word outlined.
watch(reduced, (value) => {
  if (value) on.value = true;
});

onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  observer?.disconnect();
});
</script>

<style scoped>
.cpu-word {
  font-weight: 800; /* Archivo Black has one face (no synthesis); CJK fallback picks its heavy weight */
}

.cpu-word--hero {
  font-size: clamp(7rem, 21vw, 19rem);
  --word-duration: 1.2s;
}

.cpu-word--section {
  font-size: clamp(5rem, 14vw, 12rem);
  --word-duration: 1.2s;
}

.cpu-word--stat {
  font-size: clamp(3rem, 6vw, 5rem);
  --word-duration: 0.7s;
}

.cpu-word--stat .cpu-word__outline {
  -webkit-text-stroke-width: 2.5px;
}

.cpu-word--stat .cpu-word__fill {
  -webkit-text-stroke-width: 2.5px;
}

@media (max-width: 768px) {
  .cpu-word--hero {
    font-size: clamp(6rem, 24vw, 9rem);
  }

  .cpu-word--section {
    font-size: clamp(4.5rem, 20vw, 7rem);
  }

  .cpu-word--stat {
    font-size: clamp(2.75rem, 10vw, 3.5rem);
  }
}
</style>
