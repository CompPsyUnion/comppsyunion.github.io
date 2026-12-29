<template>
  <div class="section-title" :class="`section-title--${align}`">
    <span v-if="overline" class="section-title__overline">
      <i class="section-title__sq" aria-hidden="true"></i>{{ overline }}
    </span>
    <component :is="headingTag" class="section-title__title">
      {{ title
      }}<span class="section-title__glyph" aria-hidden="true">&lt;/&gt;</span>
    </component>
    <p v-if="description" class="section-title__description">
      {{ description }}
    </p>
    <div class="section-title__line" aria-hidden="true"></div>
  </div>
</template>

<script setup lang="ts">
/**
 * Deliberate override of the layer's SectionTitle (same props: `title`
 * required, `overline?`, `description?`, `align?: 'left' | 'center'`, plus
 * `level?`) — the Marp look: yellow tag overline, `</>` glyph after the
 * title, dashed blueprint rule. Used by the custom home and every layer
 * listing page.
 *
 * `level` picks the heading element: the layer's listing pages have no other
 * heading, so the default is the page's `<h1>`; the custom home passes
 * `level="2"` because its `<h1>` is the (visually hidden) hero title.
 */
interface Props {
  title: string;
  overline?: string;
  description?: string;
  align?: "left" | "center";
  level?: 1 | 2;
}

const props = withDefaults(defineProps<Props>(), {
  align: "left",
  level: 1,
});

const headingTag = computed(() => (props.level === 2 ? "h2" : "h1"));
</script>

<style scoped>
.section-title {
  margin-bottom: var(--spacing-2xl);
}

.section-title--center {
  text-align: center;
}

.section-title__overline {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--cpu-yellow);
  color: var(--cpu-ink);
  font: 700 0.75rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 6px 12px;
  margin-bottom: var(--spacing-md);
}

.section-title__sq {
  display: inline-block;
  width: 8px;
  height: 8px;
  background: var(--cpu-ink);
}

.section-title__title {
  font-family: var(--font-display);
  font-weight: 800; /* Archivo Black has one face; CJK fallback gets its heavy weight */
  font-size: clamp(2.25rem, 4.5vw, 3.5rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: var(--color-primary);
  margin: 0 0 var(--spacing-xs);
  overflow-wrap: anywhere;
  text-wrap: pretty;
}

/* CJK titles may break before the </> glyph and orphan it on a line of its own */
:global(html[lang="zh-CN"]) .section-title__title {
  text-wrap: balance;
}

.section-title__glyph {
  font: 700 0.5em/1 var(--font-mono);
  letter-spacing: -0.05em;
  color: var(--cpu-yellow);
  margin-left: 0.25em;
  vertical-align: 0.18em;
  text-shadow: 2px 2px 0 var(--cpu-ink); /* keeps the yellow glyph legible on white */
}

html[data-color-mode="dark"] .section-title__glyph {
  text-shadow: none;
}

.section-title__description {
  font-size: 1.125rem;
  line-height: 1.6;
  color: var(--color-text-muted);
  max-width: 600px;
  margin: 0;
}

.section-title--center .section-title__description {
  margin-left: auto;
  margin-right: auto;
}

.section-title__line {
  width: 100%;
  border-top: 2px dashed var(--cpu-guide);
  margin-top: var(--spacing-md);
}
</style>
