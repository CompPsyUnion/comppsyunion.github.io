<template>
  <article class="cpu-proj">
    <div class="cpu-proj__head">
      <span
        v-if="status"
        class="cpu-proj__status"
        :class="`cpu-proj__status--${status}`"
        >{{ statusLabel }}</span
      >
      <span v-if="project.year" class="cpu-proj__year">{{ project.year }}</span>
    </div>

    <h3 class="cpu-proj__title">
      <NuxtLink :to="project._path" class="cpu-proj__link">{{
        project.title
      }}</NuxtLink>
    </h3>

    <p v-if="project.description" class="cpu-proj__desc">
      {{ project.description }}
    </p>

    <div v-if="tags.length" class="cpu-proj__tags">
      <span v-for="tag in tags" :key="tag" class="cpu-chip">{{ tag }}</span>
    </div>

    <div v-if="project.repo || project.demo" class="cpu-proj__foot">
      <a
        v-if="project.repo"
        :href="repoUrl"
        target="_blank"
        rel="noopener"
        class="cpu-proj__ext"
      >
        <Github theme="outline" :size="18" :stroke-width="3" />
        <span class="cpu-proj__ext-label">{{ t("cpu.projects.repo") }}</span>
        <span class="cpu-proj__ext-name">{{ project.repo }}</span>
      </a>
      <a
        v-if="project.demo"
        :href="project.demo"
        target="_blank"
        rel="noopener"
        class="cpu-proj__ext"
      >
        <LinkOut theme="outline" :size="16" :stroke-width="3" />
        <span class="cpu-proj__ext-label">{{ t("cpu.projects.demo") }}</span>
      </a>
    </div>
  </article>
</template>

<script setup lang="ts">
/**
 * Project highlight card. An <article>, not a link: the title is the internal
 * NuxtLink (keeps the detail routes discoverable for the prerender crawler),
 * the repository / demo links are separate anchors — never nested.
 */
import Github from "@icon-park/vue-next/es/icons/Github";
import LinkOut from "@icon-park/vue-next/es/icons/LinkOut";

interface Project {
  title?: string;
  description?: string;
  status?: string;
  year?: number;
  tags?: string[];
  repo?: string;
  demo?: string;
  _path?: string;
}

const props = defineProps<{ project: Project }>();
const { t } = useI18n();

const status = computed(() => props.project.status || "");
const statusLabel = computed(() => {
  const key = `projects.status${status.value.charAt(0).toUpperCase()}${status.value.slice(1)}`;
  return status.value ? t(key) : "";
});
const tags = computed(() => (props.project.tags || []).slice(0, 4));
const repoUrl = computed(
  () => `https://github.com/CompPsyUnion/${props.project.repo || ""}`,
);
</script>

<style scoped>
.cpu-proj {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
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

.cpu-proj:hover {
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-primary);
}

.cpu-proj__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-sm);
}

.cpu-proj__status {
  display: inline-block;
  padding: 3px 8px;
  font: 700 0.6875rem/1.4 var(--font-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.cpu-proj__status--open {
  background: var(--status-open-bg);
  color: var(--status-open-text);
}
.cpu-proj__status--ongoing {
  background: var(--status-ongoing-bg);
  color: var(--status-ongoing-text);
}
.cpu-proj__status--completed {
  background: var(--status-completed-bg);
  color: var(--status-completed-text);
}
.cpu-proj__status--maintained {
  background: var(--status-maintained-bg);
  color: var(--status-maintained-text);
}

.cpu-proj__year {
  font: 400 0.75rem/1 var(--font-mono);
  color: var(--color-text-muted);
}

.cpu-proj__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 400;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--color-primary);
}

.cpu-proj__link {
  color: inherit;
  text-decoration: none;
}

.cpu-proj__link::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
}

.cpu-proj__link:hover {
  text-decoration: underline;
  text-decoration-color: var(--cpu-yellow);
  text-decoration-thickness: 3px;
  text-underline-offset: 0.14em;
}

.cpu-proj__desc {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--color-text-muted);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.cpu-proj__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
  margin-top: var(--spacing-xs);
}

.cpu-proj__foot {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs) var(--spacing-md);
  margin-top: auto;
  padding-top: var(--spacing-md);
  border-top: 1px dashed var(--cpu-guide);
}

.cpu-proj__ext {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  font: 700 0.75rem/1.6 var(--font-mono);
  color: var(--color-text);
  text-decoration: none;
}

.cpu-proj__ext :deep(svg) {
  color: var(--color-text-muted);
  transition:
    transform 0.25s var(--cpu-ease-spring),
    color var(--transition-fast) var(--cpu-ease-out);
}

.cpu-proj__ext:hover :deep(svg) {
  color: var(--cpu-yellow);
  transform: rotate(90deg);
}

.cpu-proj__ext:hover {
  text-decoration: underline;
  text-decoration-color: var(--cpu-yellow);
  text-decoration-thickness: 2px;
}

.cpu-proj__ext-name {
  font-weight: 400;
  color: var(--color-text-muted);
  word-break: break-all;
}
</style>
