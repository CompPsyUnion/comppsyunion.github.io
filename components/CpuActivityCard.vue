<template>
  <article class="cpu-act">
    <h3 class="cpu-act__title">{{ title }}</h3>
    <div class="cpu-act__body">
      <p class="cpu-act__desc">{{ desc }}</p>
      <div v-if="links && links.length" class="cpu-act__links">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener"
          class="cpu-act__link"
        >
          <i class="cpu-marker" aria-hidden="true"></i>{{ link.label }}
        </a>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { CpuActivityLink } from "~/composables/useCpuActivities";

defineProps<{
  title: string;
  desc: string;
  links?: CpuActivityLink[];
}>();
</script>

<style scoped>
/* one activity per ruled row: title | what it is and where to read more */
.cpu-act {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
  gap: var(--spacing-lg);
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid var(--color-border);
}

.cpu-act__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.01em;
  color: var(--color-primary);
}

.cpu-act__body {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.cpu-act__desc {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--color-text);
}

.cpu-act__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs) var(--spacing-md);
  margin-top: var(--spacing-xs);
}

.cpu-act__link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  font: 700 0.75rem/1.6 var(--font-mono);
  letter-spacing: 0.04em;
  text-decoration: none;
  color: var(--color-text);
}

.cpu-act__link .cpu-marker {
  width: 6px;
  height: 6px;
}

.cpu-act__link:hover {
  color: var(--color-text);
  text-decoration: underline;
  text-decoration-color: var(--cpu-yellow);
  text-decoration-thickness: 2px;
}

@media (max-width: 767px) {
  .cpu-act {
    grid-template-columns: 1fr;
    gap: var(--spacing-xs);
  }
}
</style>
