<template>
  <section id="projects" class="cpu-section cpu-projects">
    <div class="container">
      <SectionTitle
        :level="2"
        :overline="t('cpu.projects.overline')"
        :title="t('cpu.projects.title')"
        :description="t('cpu.projects.description')"
      />
      <div class="cpu-projects__grid">
        <div
          v-for="(project, i) in projects"
          :key="project._path"
          data-reveal
          :style="{ '--i': i % 3 }"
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
.cpu-projects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--spacing-xl);
}

.cpu-projects__cta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  margin-top: var(--spacing-2xl);
}

@media (max-width: 600px) {
  .cpu-projects__grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }

  .cpu-projects__cta {
    flex-direction: column;
  }

  .cpu-projects__cta .btn {
    width: 100%;
  }
}
</style>
