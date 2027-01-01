<template>
  <section id="activities" class="cpu-section cpu-activities">
    <div class="container">
      <SectionTitle
        :level="2"
        :title="t('cpu.activities.title')"
        :description="t('cpu.activities.description')"
      />
      <div class="cpu-activities__list">
        <div
          v-for="(activity, i) in activities"
          :key="activity.title"
          data-reveal
          :style="{ '--i': i % 5 }"
        >
          <CpuActivityCard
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
.cpu-activities__list {
  border-top: 1px solid var(--color-primary);
}
</style>
