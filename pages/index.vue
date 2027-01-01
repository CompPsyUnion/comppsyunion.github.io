<template>
  <div ref="root" class="cpu-home">
    <CpuHero />
    <CpuStats />
    <CpuAbout />
    <CpuActivities />
    <CpuProjects :projects="featuredProjects" />
    <CpuPeople v-if="people.length" :members="people" />

    <section class="cpu-section cpu-news">
      <div class="container">
        <SectionTitle
          :level="2"
          :title="t('home.latestNews')"
          :description="t('home.newsDescription')"
        />
        <div class="cpu-news__grid">
          <div
            v-for="(item, i) in latestNews"
            :key="item._path"
            data-reveal
            :style="{ '--i': i }"
          >
            <NewsCard :news="item" />
          </div>
        </div>
        <div class="cpu-news__cta">
          <NuxtLink to="/news" class="btn btn-secondary">{{
            t("home.viewAllNews")
          }}</NuxtLink>
        </div>
      </div>
    </section>

    <CpuJoinCta />
  </div>
</template>

<script setup lang="ts">
/**
 * Custom home — replaces the layer's pages/index.vue (same route, still wrapped
 * in the layer layout with its header/footer/dark mode/language switcher).
 * Content is queried and locale-merged exactly like the layer's listing pages.
 */
const { t } = useI18n();
const _locale = useActiveLocale();
const _defaultLocale = useDefaultLocale();
const _localeOrder = useLocaleOrder();
const { categoryKeys } = useMemberCategories();

const root = ref<HTMLElement | null>(null);
useReveal(root);

// Latest news (3 newest, string dates only — the layer's listing rule). No
// `limit()` on the raw query: EN/ZH variants share a date and would fill the
// slots before mergeByPath collapses them — merge first, slice afterwards.
const { data: newsData } = await useAsyncData(
  `cpu-news-${_locale.value}`,
  async () => {
    const docs = await queryContent("/news")
      .where({ _hidden: { $ne: true } })
      .where({ _extension: "md" })
      .sort({ date: -1 })
      .find();
    return mergeByPath(docs, _locale.value, _defaultLocale, _localeOrder.value)
      .filter((item) => typeof item.date === "string")
      .slice(0, 3);
  },
  { watch: [_locale] },
);

const latestNews = computed(
  () => (newsData.value || []) as Array<Record<string, any>>,
);

// People preview: the Executive Committee of the latest academic year that
// appears in its dated `role` fields (category `ec`), in canonical member sort
// (order → path). The year is read from the content, so adding next year's
// committee with `role: …, AY2027/28` swaps the preview without a code change.
// Like the news query: no `limit()` before the locale merge, and no `where()`
// on a field the merge resolves — filter the merged documents instead. The
// year is matched as a bare `2026/27` and taken from every locale variant,
// because the roles differ per language ("President, AY2026/27" vs
// "主席（2026/27 学年）") and the latest year must be the same in both. No `\b`
// before the digits: in `AY2026/27` the `Y` and the `2` are both word
// characters, so a boundary anchor would never match the English roles.
const { data: membersData } = await useAsyncData(
  `cpu-members-${_locale.value}`,
  async () => {
    const docs = await queryContent("/members")
      .where({ _hidden: { $ne: true } })
      .where({ _extension: "md" })
      .find();
    const merged = mergeByPath(
      docs,
      _locale.value,
      _defaultLocale,
      _localeOrder.value,
    );
    const yearOf = (role: unknown) => {
      const match = /(\d{4})\/(\d{2})/.exec(String(role || ""));
      return match ? `${match[1]}/${match[2]}` : "";
    };
    const years = docs
      .map((doc) => yearOf(doc.role))
      .filter(Boolean)
      .sort();
    const latestYear = years[years.length - 1];
    if (!latestYear) return [];
    return sortMembers(
      merged.filter(
        (member) =>
          member.category === "ec" && yearOf(member.role) === latestYear,
      ),
      categoryKeys.value,
    );
  },
  { watch: [_locale] },
);

const people = computed(
  () => (membersData.value || []) as Array<Record<string, any>>,
);

// Project highlights: the six projects whose frontmatter sets `home_order` 1–6
const { data: projectsData } = await useAsyncData(
  `cpu-projects-${_locale.value}`,
  async () => {
    const docs = await queryContent("/projects")
      .where({ _hidden: { $ne: true } })
      .where({ _extension: "md" })
      .find();
    return mergeByPath(docs, _locale.value, _defaultLocale, _localeOrder.value)
      .filter((project) => Number(project.home_order) > 0)
      .sort((a, b) => Number(a.home_order) - Number(b.home_order))
      .slice(0, 6);
  },
  { watch: [_locale] },
);

const featuredProjects = computed(
  () => (projectsData.value || []) as Array<Record<string, any>>,
);

// Reactive title: the prerendered HTML is English; after a client-side locale switch the
// <title> has to follow (reading the global locale keeps this computed tracking the switch).
const pageTitle = computed(() => {
  void _locale.value;
  return t("home.pageTitle");
});

useHead({ title: pageTitle });
</script>

<style scoped>
.cpu-home {
  overflow-x: clip; /* decorative layers never widen the page */
}

/* news as a ledger: date | title and excerpt, hairline rows instead of cards */
.cpu-news__grid {
  display: grid;
  grid-template-columns: 1fr;
  border-top: 1px solid var(--color-primary);
}

.cpu-news__grid > * {
  display: block;
  border-bottom: 1px solid var(--color-border);
}

.cpu-news__grid :deep(article.news-card.news-card) {
  display: grid;
  grid-template-columns: minmax(0, 11rem) minmax(0, 1fr);
  column-gap: var(--spacing-lg);
  row-gap: var(--spacing-xs);
  padding: var(--spacing-md) 0;
  background: transparent;
  border: 0;
  box-shadow: none;
}

.cpu-news__grid :deep(article.news-card.news-card:hover) {
  border: 0;
  box-shadow: none;
  background: var(--color-bg-alt);
  transform: none;
}

.cpu-news__grid :deep(.news-card__date) {
  grid-column: 1;
  grid-row: 1 / span 3;
}

.cpu-news__grid :deep(.news-card__link),
.cpu-news__grid :deep(.news-card__excerpt),
.cpu-news__grid :deep(.news-card__tags) {
  grid-column: 2;
}

@media (max-width: 640px) {
  .cpu-news__grid :deep(article.news-card.news-card) {
    grid-template-columns: 1fr;
  }

  .cpu-news__grid :deep(.news-card__date) {
    grid-row: auto;
  }

  .cpu-news__grid :deep(.news-card__link),
  .cpu-news__grid :deep(.news-card__excerpt),
  .cpu-news__grid :deep(.news-card__tags) {
    grid-column: 1;
  }
}

.cpu-news__cta {
  margin-top: var(--spacing-2xl);
}

@media (max-width: 600px) {
  .cpu-news__cta .btn {
    width: 100%;
  }
}
</style>
