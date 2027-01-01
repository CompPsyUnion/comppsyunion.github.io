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

    <div class="cpu-proj__body">
      <h3 class="cpu-proj__title">
        <NuxtLink :to="project._path" class="cpu-proj__link">{{
          project.title
        }}</NuxtLink>
      </h3>

      <p v-if="project.description" class="cpu-proj__desc">
        {{ project.description }}
      </p>

      <div v-if="tags.length" class="cpu-proj__tags">
        <span v-for="tag in tags" :key="tag" class="cpu-proj__tag">{{
          tag
        }}</span>
      </div>
    </div>

    <div v-if="project.repo || project.demo" class="cpu-proj__foot">
      <a
        v-if="project.repo"
        :href="repoUrl"
        target="_blank"
        rel="noopener"
        class="cpu-proj__ext"
      >
        <Github theme="outline" :size="16" :stroke-width="3" />
        <span>{{ project.repo }}</span>
      </a>
      <a
        v-if="project.demo"
        :href="project.demo"
        target="_blank"
        rel="noopener"
        class="cpu-proj__ext"
      >
        <LinkOut theme="outline" :size="16" :stroke-width="3" />
        <span>{{ t("cpu.projects.demo") }}</span>
      </a>
    </div>
  </article>
</template>

<script setup lang="ts">
/**
 * Project highlight row. An <article>, not a link: the title is the internal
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
/* one project per ruled row: status | title, description, tags | links */
.cpu-proj {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 7fr) minmax(0, 3fr);
  gap: var(--spacing-lg);
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid var(--color-border);
}

.cpu-proj__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-xs);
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
  font: 400 0.75rem/1.4 var(--font-mono);
  color: var(--color-text-muted);
}

.cpu-proj__body {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.cpu-proj__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.01em;
  color: var(--color-primary);
}

.cpu-proj__link {
  color: inherit;
  text-decoration: none;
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
  color: var(--color-text);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.cpu-proj__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs) var(--spacing-sm);
  margin-top: var(--spacing-xs);
  font: 400 0.75rem/1.6 var(--font-mono);
  color: var(--color-text-muted);
}

.cpu-proj__tag + .cpu-proj__tag::before {
  content: "·";
  margin-right: var(--spacing-sm);
}

.cpu-proj__foot {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-xs);
}

.cpu-proj__ext {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  font: 700 0.75rem/1.6 var(--font-mono);
  color: var(--color-text);
  text-decoration: none;
  word-break: break-all;
}

.cpu-proj__ext :deep(svg) {
  flex-shrink: 0;
  color: var(--color-text-muted);
}

.cpu-proj__ext:hover {
  text-decoration: underline;
  text-decoration-color: var(--cpu-yellow);
  text-decoration-thickness: 2px;
}

@media (max-width: 1023px) {
  .cpu-proj {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-sm);
  }

  .cpu-proj__head,
  .cpu-proj__foot {
    flex-direction: row;
    align-items: center;
    gap: var(--spacing-md);
  }
}
</style>
