<template>
  <section id="projects" class="cpu-section cpu-projects">
    <div class="container">
      <SectionTitle
        :level="2"
        :title="t('cpu.projects.title')"
        :description="t('cpu.projects.description')"
      />
      <div class="cpu-projects__list">
        <div
          v-for="(project, i) in projects"
          :key="project._path"
          data-reveal
          :style="{ '--i': i % 6 }"
        >
          <CpuProjectCard :project="project" />
        </div>
      </div>
      <div class="cpu-projects__cta">
        <NuxtLink to="/projects" class="btn btn-primary">{{
          t("cpu.projects.ctaAll")
        }}</NuxtLink>
        <a
          :href="CPU_ORG_URL"
          target="_blank"
          rel="noopener"
          class="btn btn-secondary"
        >
          {{ t("cpu.projects.ctaGithub") }}
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CPU_ORG_URL } from "~/composables/useCpuSocials";

const { t } = useI18n();
defineProps<{ projects: Array<Record<string, any>> }>();
</script>

<style scoped>
.cpu-projects__list {
  border-top: 1px solid var(--color-primary);
}

.cpu-projects__cta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  margin-top: var(--spacing-2xl);
}

@media (max-width: 600px) {
  .cpu-projects__cta {
    flex-direction: column;
  }

  .cpu-projects__cta .btn {
    width: 100%;
  }
}
</style>
