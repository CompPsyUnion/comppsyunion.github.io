<template>
  <section class="cpu-hero" aria-labelledby="cpu-hero-title">
    <!-- Signature field: client-only canvas, static SVG until it mounts / without JS -->
    <ClientOnly>
      <CpuChevronField />
      <template #fallback>
        <CpuFieldStatic />
      </template>
    </ClientOnly>

    <div class="container cpu-hero__inner">
      <div class="cpu-hero__content">
        <h1 id="cpu-hero-title" class="sr-only">{{ t("cpu.hero.h1") }}</h1>

        <span class="cpu-tag cpu-hero__tag">
          <i class="cpu-tag__sq" aria-hidden="true"></i>
          <span class="cpu-tag__glyph" aria-hidden="true">&lt;/&gt;</span>
          {{ t("cpu.hero.tag") }}
        </span>

        <CpuMegaWord
          class="cpu-hero__word"
          :word="t('cpu.hero.word')"
          size="hero"
          caret
          glitch
          trigger="mount"
          bg="var(--cpu-black)"
        />

        <p class="cpu-hero__slogan">
          <span class="cpu-hero__slogan-group">
            <svg
              class="cpu-hero__chevron"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M15 4 L7 12 L15 20" />
            </svg>
            <span>{{ t("cpu.hero.slogan1") }}</span>
          </span>
          <i class="cpu-hero__slot" aria-hidden="true"></i>
          <span>{{ t("cpu.hero.slogan2") }}</span>
          <i class="cpu-hero__slot" aria-hidden="true"></i>
          <span class="cpu-hero__slogan-group">
            <span>{{ t("cpu.hero.slogan3") }}</span>
            <svg
              class="cpu-hero__chevron"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M9 4 L17 12 L9 20" />
            </svg>
          </span>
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

      <div class="cpu-hero__visual">
        <img
          class="cpu-hero__sticker"
          :src="withBase('/images/cpu-logo.png')"
          width="260"
          height="260"
          alt="Computer Psycho Union logo"
          decoding="async"
        />

        <p class="cpu-hero__since">
          <span class="cpu-hero__caret" aria-hidden="true"></span
          >{{ t("cpu.hero.since") }}
        </p>
      </div>
    </div>

    <a href="#about" class="cpu-hero__scroll">
      {{ t("cpu.hero.scroll") }}
      <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
        <path d="M2 3 L10 6 L2 9 Z" />
      </svg>
    </a>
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
  z-index: 1;
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: var(--spacing-2xl);
  align-items: center;
  min-height: calc(100svh - var(--header-height) - 4px);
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

.cpu-tag__glyph {
  font: 700 0.875rem/1 var(--font-mono);
  letter-spacing: -0.05em;
}

.cpu-hero__word {
  margin-left: -0.04em; /* optical: the stroke hugs the glyph box */
  margin-bottom: var(--spacing-sm);
}

/* Slogan row: three display words between yellow chevrons and rotated-square slots */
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

.cpu-hero__slogan span:hover {
  color: var(--cpu-yellow);
}

/* a chevron never orphans onto its own line */
.cpu-hero__slogan-group {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-sm);
  white-space: nowrap;
}

.cpu-hero__chevron {
  width: 0.8em;
  height: 0.8em;
  flex-shrink: 0;
  fill: none;
  stroke: var(--cpu-yellow);
  stroke-width: 4;
  stroke-linecap: square;
  stroke-linejoin: miter;
  transition: transform 0.25s var(--cpu-ease-spring);
}

.cpu-hero__chevron:first-child:hover {
  transform: translateX(-3px);
}

.cpu-hero__chevron:last-child:hover {
  transform: translateX(3px);
}

.cpu-hero__slot {
  display: inline-block;
  width: 0.5em;
  height: 0.5em;
  background: var(--cpu-yellow);
  transform: rotate(45deg);
  transition: transform 0.25s var(--cpu-ease-spring);
}

.cpu-hero__slot:hover {
  transform: rotate(135deg) scale(1.2);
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

/* Sticker */
.cpu-hero__visual {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-lg);
}

.cpu-hero__sticker {
  display: block;
  width: 260px;
  height: 260px;
  object-fit: cover;
  transform: rotate(-3deg);
  box-shadow: 8px 8px 0 rgb(247 212 71 / 0.25);
  transition:
    transform var(--transition-base) var(--cpu-ease-spring),
    box-shadow var(--transition-base) var(--cpu-ease-spring);
}

.cpu-hero__sticker:hover {
  transform: rotate(0deg) translate(-2px, -2px);
  box-shadow: 10px 10px 0 rgb(247 212 71 / 0.3);
}

.cpu-hero__since {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  margin: 0;
  font: 500 0.8125rem/1.4 var(--font-mono);
  color: var(--cpu-steel);
}

.cpu-hero__caret {
  display: inline-block;
  width: 8px;
  height: 14px;
  background: var(--cpu-yellow);
  animation: cpuBlink 1.1s steps(1, end) infinite;
}

/* Scroll cue */
.cpu-hero__scroll {
  position: absolute;
  left: max(var(--spacing-lg), calc((100% - 1280px) / 2 + 1rem));
  bottom: var(--spacing-lg);
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  font: 700 0.6875rem/1 var(--font-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--cpu-steel);
  transition: color var(--transition-fast) var(--cpu-ease-out);
}

.cpu-hero__scroll svg {
  width: 10px;
  height: 10px;
  fill: var(--cpu-yellow);
  animation: cpuNudge 1.6s var(--cpu-ease-out) infinite;
}

.cpu-hero__scroll:hover {
  color: var(--cpu-yellow);
}

@keyframes cpuNudge {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(4px);
  }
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

  .cpu-hero__slogan-group {
    gap: 4px;
  }

  .cpu-hero__sticker {
    width: 160px;
    height: 160px;
  }

  .cpu-hero__actions {
    width: 100%;
    flex-direction: column;
  }

  .cpu-hero__actions .btn {
    width: 100%;
  }

  .cpu-hero__scroll {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cpu-hero__caret,
  .cpu-hero__scroll svg {
    animation: none;
  }
}
</style>
