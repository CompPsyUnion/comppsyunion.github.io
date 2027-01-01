<template>
  <section class="cpu-hero" aria-labelledby="cpu-hero-title">
    <div class="container cpu-hero__inner">
      <div class="cpu-hero__content">
        <h1 id="cpu-hero-title" class="sr-only">{{ t("cpu.hero.h1") }}</h1>

        <span class="cpu-tag cpu-hero__tag">{{ t("cpu.hero.tag") }}</span>

        <!-- the brand's mega word: outlined, filled in once on screen -->
        <CpuMegaWord
          class="cpu-hero__word"
          :word="t('cpu.hero.word')"
          size="hero"
          trigger="mount"
          bg="var(--cpu-black)"
        />

        <!-- motto (it is printed on the logo): three words between yellow squares -->
        <p class="cpu-hero__slogan">
          <span>{{ t("cpu.hero.slogan1") }}</span>
          <i class="cpu-hero__slot" aria-hidden="true"></i>
          <span>{{ t("cpu.hero.slogan2") }}</span>
          <i class="cpu-hero__slot" aria-hidden="true"></i>
          <span>{{ t("cpu.hero.slogan3") }}</span>
        </p>

        <p class="cpu-hero__title">{{ t("cpu.hero.title") }}</p>
        <p class="cpu-hero__desc">{{ t("cpu.hero.description") }}</p>

        <div class="cpu-hero__actions">
          <a href="#activities" class="btn btn-primary">{{
            t("cpu.hero.ctaActivities")
          }}</a>
          <NuxtLink to="/positions" class="btn btn-secondary">{{
            t("cpu.hero.ctaJoin")
          }}</NuxtLink>
        </div>

        <CpuSocials class="cpu-hero__hints" variant="dark" handle />
      </div>

      <figure class="cpu-hero__photo">
        <img
          :src="withBase('/images/hackathon-2026.jpg')"
          :alt="t('cpu.hero.photoAlt')"
          width="1200"
          height="900"
          fetchpriority="high"
          decoding="async"
        />
        <figcaption>{{ t("cpu.hero.photoCaption") }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
/**
 * Hero — black in BOTH colour modes (it reads the mode-independent --cpu-*
 * tokens), so the hero scopes its own button colours.
 */
const { t } = useI18n();
const { withBase } = useBasePath();
</script>

<style scoped>
.cpu-hero {
  position: relative;
  margin-top: var(--header-height);
  overflow: hidden;
  background: var(--cpu-black);
  color: var(--cpu-paper);
  border-top: 4px solid var(--cpu-yellow);
}

.cpu-hero__inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  gap: var(--spacing-2xl);
  align-items: center;
  min-height: min(calc(100svh - var(--header-height) - 4px), 820px);
  padding-top: var(--spacing-2xl);
  padding-bottom: var(--spacing-3xl);
}

.cpu-hero__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-md);
}

.cpu-hero__tag {
  margin-bottom: var(--spacing-sm);
}

.cpu-hero__word {
  margin-left: -0.04em; /* optical: the stroke hugs the glyph box */
  margin-bottom: var(--spacing-sm);
}

.cpu-hero__slogan {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-sm) var(--spacing-md);
  margin: 0;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  line-height: 1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  color: var(--cpu-paper);
}

.cpu-hero__slot {
  display: inline-block;
  width: 0.5em;
  height: 0.5em;
  background: var(--cpu-yellow);
  transform: rotate(45deg);
}

.cpu-hero__title {
  margin: var(--spacing-xs) 0 0;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.375rem, 2.4vw, 1.875rem);
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: var(--cpu-yellow);
}

.cpu-hero__desc {
  margin: 0;
  max-width: 560px;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: var(--cpu-steel);
}

.cpu-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  margin-top: var(--spacing-sm);
}

/* Hero buttons — the hero is black in both colour modes */
.cpu-hero .btn {
  padding: 0.9rem 1.4rem;
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  text-decoration: none;
}

.cpu-hero .btn.btn-primary {
  background: var(--cpu-yellow);
  color: var(--cpu-ink);
  box-shadow: 4px 4px 0 var(--cpu-paper);
}

.cpu-hero .btn.btn-primary:hover {
  transform: translate(3px, 3px);
  box-shadow: 1px 1px 0 var(--cpu-paper);
}

.cpu-hero .btn.btn-primary:active {
  transform: translate(4px, 4px);
  box-shadow: 0 0 0 var(--cpu-paper);
}

.cpu-hero .btn.btn-secondary {
  background: transparent;
  color: var(--cpu-yellow);
  border: 2px solid var(--cpu-yellow);
  box-shadow: none;
}

.cpu-hero .btn.btn-secondary:hover {
  background: var(--cpu-yellow);
  color: var(--cpu-ink);
}

.cpu-hero__hints {
  margin-top: var(--spacing-md);
}

/* the hackathon photograph, credited under it */
.cpu-hero__photo {
  margin: 0;
}

.cpu-hero__photo img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid rgb(247 212 71 / 0.35);
}

.cpu-hero__photo figcaption {
  margin-top: var(--spacing-sm);
  font: 400 0.75rem/1.5 var(--font-mono);
  color: var(--cpu-steel);
}

@media (max-width: 1024px) {
  .cpu-hero__inner {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 767px) {
  .cpu-hero__inner {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
    min-height: 0;
    padding-top: var(--spacing-xl);
    padding-bottom: var(--spacing-2xl);
  }

  .cpu-hero__slogan {
    font-size: clamp(1.1rem, 5vw, 1.5rem);
    gap: 4px 8px;
  }

  .cpu-hero__actions {
    width: 100%;
    flex-direction: column;
  }

  .cpu-hero__actions .btn {
    width: 100%;
  }
}
</style>
