<template>
  <section class="cpu-stats" aria-labelledby="cpu-stats-title">
    <div class="container">
      <h2 id="cpu-stats-title" class="sr-only">{{ t("cpu.stats.title") }}</h2>

      <div class="cpu-stats__grid">
        <div
          v-for="(tile, i) in tiles"
          :key="tile"
          class="cpu-stats__tile"
          data-reveal
          :style="{ '--i': i }"
        >
          <span class="sr-only"
            >{{ t(`cpu.stats.${tile}`) }}
            {{ t(`cpu.stats.${tile}Label`) }}</span
          >
          <CpuMegaWord
            class="cpu-stats__number"
            :word="t(`cpu.stats.${tile}`)"
            size="stat"
            stroke="var(--cpu-stat-word)"
            fill="var(--cpu-stat-word)"
          />
          <span class="cpu-stats__label">
            <i class="cpu-marker" aria-hidden="true"></i
            >{{ t(`cpu.stats.${tile}Label`) }}
          </span>
          <span class="cpu-stats__note">{{ t(`cpu.stats.${tile}Note`) }}</span>
        </div>
      </div>

      <p class="cpu-stats__sources">
        <span class="cpu-stats__sources-label">{{
          t("cpu.stats.sources")
        }}</span>
        <a
          v-for="source in sources"
          :key="source.href"
          :href="source.href"
          target="_blank"
          rel="noopener"
          >{{ source.label }}</a
        >
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
/**
 * Stats strip — every number is sourced (links under the grid). The numbers
 * are outlined→solid mega words that flip when the tile reveals.
 */
const { t } = useI18n();
const activeLocale = useActiveLocale();

const tiles = ["repos", "sessions", "hackathon", "societies"] as const;

const sources = computed(() => {
  const zh = activeLocale.value === "zh-CN";
  return [
    { label: t("cpu.stats.source1"), href: "https://github.com/CompPsyUnion" },
    {
      label: t("cpu.stats.source2"),
      href: "https://github.com/CompPsyUnion/2526-weekly-session",
    },
    {
      label: t("cpu.stats.source3"),
      href: zh
        ? "https://www.nottingham.edu.cn/cn/science-engineering/news/article.aspx?id=a80aaa0e-0d11-4298-9275-d8256b2778cc&language=zh"
        : "https://www.nottingham.edu.cn/en/science-engineering/news/article.aspx?id=a80aaa0e-0d11-4298-9275-d8256b2778cc&language=en-GB",
    },
    {
      label: t("cpu.stats.source4"),
      href: zh
        ? "https://www.nottingham.edu.cn/cn/university-life/home.aspx"
        : "https://www.nottingham.edu.cn/en/university-life/home.aspx",
    },
  ];
});
</script>

<style scoped>
.cpu-stats {
  background: var(--color-bg);
  border-top: 2px solid var(--color-primary);
  border-bottom: 2px solid var(--color-primary);
  padding: var(--spacing-2xl) 0 var(--spacing-xl);
}

.cpu-stats__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-xl) var(--spacing-lg);
}

.cpu-stats__tile {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  padding-left: var(--spacing-md);
  border-left: 2px solid var(--color-border);
}

.cpu-stats__number {
  color: var(--color-primary);
  margin-bottom: var(--spacing-xs);
}

.cpu-stats__label {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--color-text);
}

.cpu-stats__label .cpu-marker {
  margin-top: 0.45em;
}

.cpu-stats__note {
  font: 400 0.75rem/1.5 var(--font-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.cpu-stats__sources {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--spacing-xs) var(--spacing-md);
  margin: var(--spacing-xl) 0 0;
  font: 400 0.75rem/1.5 var(--font-mono);
  color: var(--color-text-muted);
}

.cpu-stats__sources-label {
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.cpu-stats__sources a {
  color: var(--color-text-muted);
  text-decoration-color: var(--cpu-yellow);
}

.cpu-stats__sources a:hover {
  color: var(--color-primary);
}

@media (max-width: 767px) {
  .cpu-stats__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 479px) {
  .cpu-stats__grid {
    grid-template-columns: 1fr;
  }

  .cpu-stats__sources {
    justify-content: flex-start;
  }
}
</style>
