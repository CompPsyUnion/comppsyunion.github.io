<template>
  <section id="join" class="cpu-join">
    <div class="container cpu-join__grid">
      <div class="cpu-join__main">
        <span class="cpu-join__overline">
          <i class="cpu-join__sq" aria-hidden="true"></i
          >{{ t("cpu.join.overline") }}
        </span>

        <CpuMegaWord
          class="cpu-join__word"
          :word="t('cpu.join.word')"
          size="section"
          stroke="#111111"
          fill="#111111"
          bg="var(--cpu-yellow)"
        />

        <h2 class="cpu-join__title">{{ t("cpu.join.title") }}</h2>
        <p class="cpu-join__p">{{ t("cpu.join.p1") }}</p>
        <p class="cpu-join__p cpu-join__p--muted">{{ t("cpu.join.p2") }}</p>

        <div class="cpu-join__actions">
          <a :href="`mailto:${CPU_EMAIL}`" class="cpu-btn cpu-btn--ink">{{
            t("cpu.join.ctaEmail")
          }}</a>
          <a
            :href="CPU_DISCORD_URL"
            target="_blank"
            rel="noopener"
            class="cpu-btn cpu-btn--ink"
          >
            {{ t("cpu.join.ctaDiscord") }}
          </a>
          <NuxtLink to="/positions" class="cpu-btn cpu-btn--outline-ink">{{
            t("cpu.join.ctaHow")
          }}</NuxtLink>
        </div>
      </div>

      <aside class="cpu-join__side">
        <h3 class="cpu-join__side-title">{{ t("cpu.join.findUs") }}</h3>
        <CpuSocials
          variant="ink"
          :ids="['github', 'wechat', 'discord', 'blog', 'email']"
        />
      </aside>
    </div>
  </section>
</template>

<script setup lang="ts">
/** Yellow block — the Marp "yellow divider" page. Identical in both colour modes. */
import { CPU_DISCORD_URL, CPU_EMAIL } from "~/composables/useCpuSocials";

const { t } = useI18n();
</script>

<style scoped>
.cpu-join {
  position: relative;
  background: var(--cpu-yellow);
  color: var(--cpu-ink);
  border-top: 4px solid var(--cpu-ink);
  padding: var(--spacing-3xl) 0;
}

.cpu-join__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-2xl);
  align-items: center;
}

.cpu-join__overline {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: var(--cpu-ink);
  color: var(--cpu-yellow);
  font: 700 0.75rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.cpu-join__sq {
  display: inline-block;
  width: 8px;
  height: 8px;
  background: var(--cpu-yellow);
}

.cpu-join__word {
  display: flex;
  margin: var(--spacing-lg) 0 var(--spacing-sm);
  margin-left: -0.04em;
}

.cpu-join__title {
  margin: 0 0 var(--spacing-md);
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 2.5rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: var(--cpu-ink);
}

.cpu-join__p {
  max-width: 560px;
  margin: 0 0 var(--spacing-sm);
  font-size: 1.0625rem;
  line-height: 1.65;
  color: var(--cpu-ink);
}

.cpu-join__p--muted {
  color: #4a4535;
}

.cpu-join__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  margin-top: var(--spacing-xl);
}

.cpu-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.9rem 1.4rem;
  font: 700 0.8125rem/1 var(--font-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition:
    transform var(--transition-fast) var(--cpu-ease-out),
    box-shadow var(--transition-fast) var(--cpu-ease-out),
    background-color var(--transition-fast) var(--cpu-ease-out),
    color var(--transition-fast) var(--cpu-ease-out);
}

.cpu-btn--ink {
  background: var(--cpu-ink);
  color: var(--cpu-yellow);
  box-shadow: 4px 4px 0 var(--cpu-white);
}

.cpu-btn--outline-ink {
  background: transparent;
  color: var(--cpu-ink);
  border: 2px solid var(--cpu-ink);
  box-shadow: 4px 4px 0 var(--cpu-ink);
}

.cpu-btn:hover {
  transform: translate(3px, 3px);
  box-shadow: 1px 1px 0 var(--cpu-ink);
}

.cpu-btn--ink:hover {
  box-shadow: 1px 1px 0 var(--cpu-white);
  background: var(--cpu-black);
}

.cpu-btn--outline-ink:hover {
  background: var(--cpu-ink);
  color: var(--cpu-yellow);
}

.cpu-btn:active {
  transform: translate(4px, 4px);
  box-shadow: 0 0 0 var(--cpu-ink);
}

.cpu-btn--ink:active {
  box-shadow: 0 0 0 var(--cpu-white);
}

.cpu-join__side {
  padding: var(--spacing-xl);
  border: 2px dashed var(--cpu-ink);
}

.cpu-join__side-title {
  margin: 0 0 var(--spacing-md);
  font: 700 0.75rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cpu-ink);
}

.cpu-join__side :deep(.cpu-socials) {
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-sm);
}

.cpu-join__side :deep(.cpu-socials__link) {
  font-size: 0.9375rem;
  line-height: 1.6;
}

@media (max-width: 1023px) {
  .cpu-join__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .cpu-join__actions {
    flex-direction: column;
  }

  .cpu-btn {
    width: 100%;
  }
}
</style>
