<template>
  <section id="people" class="cpu-section cpu-people">
    <div class="container">
      <SectionTitle
        :level="2"
        :title="t('cpu.people.title')"
        :description="t('cpu.people.description')"
      />
      <div class="cpu-people__grid">
        <div
          v-for="(member, i) in members"
          :key="member._path"
          data-reveal
          :style="{ '--i': i % 3 }"
        >
          <NuxtLink :to="member._path" class="cpu-people__tile">
            <img
              v-if="member.image"
              class="cpu-people__avatar"
              :src="avatarSrc(member)"
              alt=""
              width="48"
              height="48"
              loading="lazy"
              decoding="async"
            />

            <span class="cpu-people__text">
              <span class="cpu-people__name">{{ member.name }}</span>
              <span class="cpu-people__role">{{
                member.role || member.title
              }}</span>
            </span>
          </NuxtLink>
        </div>
        <!-- The link to the full Members page closes the roster as one more row. -->
        <div data-reveal :style="{ '--i': members.length % 3 }">
          <NuxtLink
            to="/members/all"
            class="cpu-people__tile cpu-people__tile--cta"
          >
            <span class="cpu-people__cta-mark" aria-hidden="true">
              <ArrowRight
                theme="outline"
                :size="28"
                :stroke-width="3"
                fill="currentColor"
              />
            </span>
            <span class="cpu-people__text">
              <span class="cpu-people__name">{{ t("cpu.people.cta") }}</span>
              <span class="cpu-people__role">{{
                t("cpu.people.ctaHint")
              }}</span>
            </span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
/**
 * Compact people tiles (public profiles only); the whole tile links to the
 * profile. The page hands in the members to show — the current academic year's
 * Executive Committee — followed by a tile linking to the Members page.
 */
import ArrowRight from "@icon-park/vue-next/es/icons/ArrowRight";

const { t } = useI18n();
const { withBase } = useBasePath();

defineProps<{ members: Array<Record<string, any>> }>();

const avatarSrc = (member: Record<string, any>) =>
  withBase(
    member.image
      ? resolveContentImage(member.image, member._id)
      : "/images/avatar.svg",
  );
</script>

<style scoped>
/* the committee as a two-column roster: one person per ruled row */
.cpu-people__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: var(--spacing-2xl);
  border-top: 1px solid var(--color-primary);
}

.cpu-people__tile {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: var(--spacing-md);
  align-items: center;
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid var(--color-border);
  color: inherit;
  text-decoration: none;
}

.cpu-people__tile:hover .cpu-people__name {
  color: var(--cpu-yellow);
  text-decoration: underline;
  text-decoration-color: var(--cpu-yellow);
  text-decoration-thickness: 2px;
}

.cpu-people__avatar {
  display: block;
  width: 48px;
  height: 48px;
  object-fit: cover;
}

.cpu-people__cta-mark {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  color: var(--cpu-yellow);
}

.cpu-people__tile--cta:hover .cpu-people__cta-mark {
  transform: translateX(4px);
}

.cpu-people__cta-mark {
  transition: transform var(--transition-base) var(--cpu-ease-out);
}

.cpu-people__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.cpu-people__name {
  font-family: var(--font-display);
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.25;
  color: var(--color-primary);
}

.cpu-people__role {
  font: 400 0.8125rem/1.4 var(--font-mono);
  letter-spacing: 0.02em;
  color: var(--color-text-muted);
}

@media (max-width: 767px) {
  .cpu-people__grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cpu-people__tile--cta:hover .cpu-people__cta-mark {
    transform: none;
  }
}
</style>
