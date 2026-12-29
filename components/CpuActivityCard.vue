<template>
  <article class="cpu-act">
    <span class="cpu-act__num" aria-hidden="true">{{ number }}</span>
    <div class="cpu-act__body">
      <h3 class="cpu-act__title">{{ title }}</h3>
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
          <span class="cpu-act__ext" aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { CpuActivityLink } from "~/composables/useCpuActivities";

interface Props {
  index: number;
  title: string;
  desc: string;
  links?: CpuActivityLink[];
}

const props = defineProps<Props>();

const number = computed(() => String(props.index).padStart(2, "0"));
</script>

<style scoped>
.cpu-act {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--spacing-md);
  height: 100%;
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-lg);
  transition:
    transform var(--transition-base) var(--cpu-ease-out),
    box-shadow var(--transition-base) var(--cpu-ease-out),
    border-color var(--transition-base) var(--cpu-ease-out);
}

.cpu-act:hover {
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-primary);
}

.cpu-act__num {
  font: 700 2.5rem/1 var(--font-mono);
  letter-spacing: -0.04em;
  color: var(--cpu-yellow-soft);
  -webkit-text-stroke: 1px var(--cpu-ink);
  user-select: none;
}

html[data-color-mode="dark"] .cpu-act__num {
  color: var(--cpu-yellow);
  -webkit-text-stroke: 0;
}

.cpu-act__body {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.cpu-act__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 400;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--color-primary);
}

.cpu-act__desc {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--color-text-muted);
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

.cpu-act__ext {
  color: var(--color-text-muted);
  font-weight: 400;
}

@media (max-width: 479px) {
  .cpu-act {
    grid-template-columns: 1fr;
    gap: var(--spacing-sm);
  }

  .cpu-act__num {
    font-size: 2rem;
  }
}
</style>
