<template>
  <section id="activities" class="cpu-section cpu-activities">
    <div class="container">
      <SectionTitle
        :level="2"
        :overline="t('cpu.activities.overline')"
        :title="t('cpu.activities.title')"
        :description="t('cpu.activities.description')"
      />
      <div class="cpu-activities__grid">
        <!-- data-reveal lives on the wrapper: the card's own hover transform
             would otherwise lose to the reveal rule's specificity -->
        <div
          v-for="(activity, i) in activities"
          :key="activity.title"
          data-reveal
          :style="{ '--i': i % 5 }"
        >
          <CpuActivityCard
            :index="i + 1"
            :title="activity.title"
            :desc="activity.desc"
            :links="activity.links"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n();
const activities = useCpuActivities();
</script>

<style scoped>
.cpu-activities__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-xl);
}

@media (max-width: 767px) {
  .cpu-activities__grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }
}
</style>
