<template>
  <section id="about" class="cpu-section cpu-about">
    <div class="container cpu-about__grid">
      <div class="cpu-about__copy">
        <SectionTitle
          :level="2"
          :overline="t('cpu.about.overline')"
          :title="t('cpu.about.title')"
        />
        <p data-reveal>{{ t("cpu.about.p1") }}</p>
        <p data-reveal :style="{ '--i': 1 }">{{ t("cpu.about.p2") }}</p>
        <p class="cpu-about__affiliation" data-reveal :style="{ '--i': 2 }">
          <i class="cpu-marker" aria-hidden="true"></i>
          <span>
            {{ t("cpu.about.affiliation") }}
            <a :href="societiesUrl" target="_blank" rel="noopener"
              >{{ t("cpu.about.affiliationLink") }} ↗</a
            >
          </span>
        </p>
      </div>

      <aside
        class="cpu-about__structure"
        data-reveal
        :style="{ '--i': 1 }"
        :aria-label="t('cpu.about.structureTitle')"
      >
        <h3 class="cpu-about__structure-title">
          <span class="cpu-tag"
            ><i class="cpu-tag__sq" aria-hidden="true"></i
            >{{ t("cpu.about.structureTitle") }}</span
          >
        </h3>
        <ul class="cpu-about__bodies">
          <li
            v-for="body in bodies"
            :key="body.nameKey"
            class="cpu-about__body"
          >
            <span class="cpu-tag cpu-about__body-name">{{
              t(body.nameKey)
            }}</span>
            <span class="cpu-about__body-alt">{{ t(body.altKey) }}</span>
            <span class="cpu-about__body-desc">{{ t(body.descKey) }}</span>
          </li>
        </ul>
        <p class="cpu-about__structure-note">
          <span aria-hidden="true">&lt;/&gt;</span>
          {{ t("cpu.about.affiliationShort") }}
        </p>
      </aside>
    </div>
  </section>
</template>

<script setup lang="ts">
/**
 * About: copy on the left, the three bodies of the association on a black
 * card (black in both modes — a "poster" panel) on the right.
 */
const { t } = useI18n();
const activeLocale = useActiveLocale();

const bodies = [
  {
    nameKey: "members.ec",
    altKey: "cpu.about.ecAlt",
    descKey: "cpu.about.ecDesc",
  },
  {
    nameKey: "members.tech",
    altKey: "cpu.about.techAlt",
    descKey: "cpu.about.techDesc",
  },
  {
    nameKey: "members.publicity",
    altKey: "cpu.about.publicityAlt",
    descKey: "cpu.about.publicityDesc",
  },
];

const societiesUrl = computed(() =>
  activeLocale.value === "zh-CN"
    ? "https://www.nottingham.edu.cn/cn/department-of-campus-life/student-engagement/organisations-and-societies.aspx"
    : "https://www.nottingham.edu.cn/en/department-of-campus-life/student-engagement/organisations-and-societies.aspx",
);
</script>

<style scoped>
.cpu-about__grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: var(--spacing-2xl);
  align-items: start;
}

.cpu-about__copy p {
  font-size: 1.125rem;
  line-height: 1.7;
  color: var(--color-text);
  max-width: 640px;
}

.cpu-about__affiliation {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-lg);
  padding-top: var(--spacing-lg);
  border-top: 2px dashed var(--cpu-guide);
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.cpu-about__affiliation .cpu-marker {
  margin-top: 0.4em;
}

.cpu-about__structure {
  background: var(--cpu-black);
  color: var(--cpu-paper);
  border-left: 2px solid var(--cpu-yellow);
  box-shadow: var(--shadow-lg);
  padding: var(--spacing-xl);
}

.cpu-about__structure-title {
  margin: 0 0 var(--spacing-lg);
  font: inherit;
}

.cpu-about__bodies {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  margin: 0;
  padding: 0;
  list-style: none;
}

.cpu-about__body {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--spacing-xs) var(--spacing-md);
  align-items: center;
  margin: 0;
  padding: 0;
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px dashed rgb(236 235 228 / 0.14);
}

.cpu-about__body:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.cpu-about__body::before {
  content: none !important;
}

.cpu-about__body-name {
  grid-column: 1 / -1;
  justify-self: start;
}

.cpu-about__body-alt {
  font: 400 0.8125rem/1.4 var(--font-mono);
  color: var(--cpu-yellow);
  letter-spacing: 0.02em;
}

.cpu-about__body-desc {
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--cpu-steel);
}

.cpu-about__structure-note {
  display: flex;
  gap: var(--spacing-sm);
  margin: var(--spacing-lg) 0 0;
  font: 400 0.75rem/1.5 var(--font-mono);
  color: var(--cpu-steel);
}

.cpu-about__structure-note span {
  color: var(--cpu-yellow);
  font-weight: 700;
}

@media (max-width: 1023px) {
  .cpu-about__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 479px) {
  .cpu-about__structure {
    padding: var(--spacing-lg);
  }
}
</style>
