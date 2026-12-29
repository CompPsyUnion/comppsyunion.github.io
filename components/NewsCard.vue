<template>
  <article class="news-card">
    <time v-if="formattedDate" class="news-card__date" :datetime="news.date">
      {{ formattedDate }}
    </time>
    <NuxtLink :to="news._path" class="news-card__link">
      <h3 class="news-card__title">{{ news.title }}</h3>
    </NuxtLink>
    <p class="news-card__excerpt" v-if="news.description">
      {{ news.description }}
    </p>
    <div class="news-card__tags" v-if="news.tags && news.tags.length">
      <span
        v-for="tag in news.tags.slice(0, 3)"
        :key="tag"
        class="news-card__tag"
      >
        {{ tag }}
      </span>
    </div>
  </article>
</template>

<script setup lang="ts">
/**
 * Deliberate override of the layer's NewsCard (same `news` prop): yellow mono
 * date tag, square chips, hard shadow. The date is formatted in the active
 * locale read from the GLOBAL i18n instance (the layer's `useI18n().locale`
 * lags client-side switches on static hosting — see useActiveLocale).
 */
interface NewsItem {
  title?: string;
  date?: string;
  description?: string;
  tags?: string[];
  _path?: string;
  key?: string;
}

interface Props {
  news: NewsItem;
}

const props = defineProps<Props>();

const activeLocale = useActiveLocale();

const formattedDate = computed(() => {
  // No clock-based fallback: a dateless item simply shows no tag (and the
  // server and client renders stay identical).
  if (!props.news.date) return "";
  const date = new Date(props.news.date);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(
    activeLocale.value === "zh-CN" ? "zh-CN" : "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  );
});
</script>

<style scoped>
.news-card {
  position: relative;
  background: var(--color-bg-alt);
  padding: var(--spacing-lg);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-md);
  transition:
    transform var(--transition-base) var(--cpu-ease-out),
    box-shadow var(--transition-base) var(--cpu-ease-out),
    border-color var(--transition-base) var(--cpu-ease-out);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-sm);
  height: 100%;
}

.news-card:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-lg);
  transform: translate(-2px, -2px);
}

.news-card__date {
  display: inline-block;
  background: var(--cpu-yellow);
  color: var(--cpu-ink);
  font: 700 0.6875rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 4px 8px;
}

.news-card__link {
  text-decoration: none;
}

.news-card__link::after {
  content: "";
  position: absolute;
  inset: 0;
}

.news-card__title {
  display: inline;
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 800;
  line-height: 1.4;
  color: var(--color-primary);
  margin: 0;
  background-image: linear-gradient(var(--cpu-yellow), var(--cpu-yellow));
  background-repeat: no-repeat;
  background-size: 0 3px;
  background-position: 0 100%;
  transition: background-size var(--transition-base) var(--cpu-ease-out);
}

.news-card:hover .news-card__title {
  background-size: 100% 3px;
}

.news-card__excerpt {
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--color-text-muted);
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
  margin-top: auto;
  padding-top: var(--spacing-xs);
}

.news-card__tag {
  font: 400 0.6875rem/1.5 var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 2px 8px;
  border: 1px solid var(--color-border);
  color: var(--color-text-muted);
}
</style>
