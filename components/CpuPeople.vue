<template>
  <section id="people" class="cpu-section cpu-people">
    <div class="container">
      <SectionTitle
        :level="2"
        :overline="t('cpu.people.overline')"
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
              class="cpu-people__avatar"
              :src="avatarSrc(member)"
              alt=""
              width="64"
              height="64"
              loading="lazy"
              decoding="async"
            />

            <span class="cpu-people__text">
              <span class="cpu-people__name">{{ member.name }}</span>
              <span class="cpu-people__role">{{
                member.role || member.title
              }}</span>
            </span>
            <i class="cpu-marker cpu-people__marker" aria-hidden="true"></i>
          </NuxtLink>
        </div>
        <!-- The link to the full Members page closes the grid as one more tile,
             so the current Executive Committee (seven members) never leaves a
             lone card on the last row. -->
        <div data-reveal :style="{ '--i': members.length % 3 }">
          <NuxtLink
            to="/members/ec"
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
            <i class="cpu-marker cpu-people__marker" aria-hidden="true"></i>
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
.cpu-people__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-lg) var(--spacing-xl);
}

.cpu-people__tile {
  position: relative;
  display: grid;
  grid-template-columns: 64px 1fr auto;
  gap: var(--spacing-md);
  align-items: center;
  height: 100%;
  padding: var(--spacing-md);
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
  color: inherit;
  text-decoration: none;
  transition:
    transform var(--transition-base) var(--cpu-ease-out),
    box-shadow var(--transition-base) var(--cpu-ease-out),
    border-color var(--transition-base) var(--cpu-ease-out);
}

.cpu-people__tile:hover {
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-md);
  border-color: var(--color-primary);
}

.cpu-people__avatar {
  display: block;
  width: 64px;
  height: 64px;
  object-fit: cover;
  box-shadow: 3px 3px 0 var(--cpu-yellow);
}

/* The "Meet the team" tile: same chrome, dashed rule instead of a card edge
   and an arrow block where the avatar would be. */
.cpu-people__tile--cta {
  border-style: dashed;
}

.cpu-people__cta-mark {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  color: var(--cpu-yellow);
  background: var(--cpu-black);
  box-shadow: 3px 3px 0 var(--cpu-yellow);
  transition:
    color var(--transition-base) var(--cpu-ease-out),
    background var(--transition-base) var(--cpu-ease-out);
}

.cpu-people__tile--cta:hover .cpu-people__cta-mark {
  color: var(--cpu-black);
  background: var(--cpu-yellow);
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
  font-weight: 400;
  line-height: 1.25;
  color: var(--color-primary);
}

.cpu-people__role {
  font: 700 0.6875rem/1.4 var(--font-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-secondary);
}

.cpu-people__marker {
  width: 6px;
  height: 6px;
}

@media (max-width: 1023px) {
  .cpu-people__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .cpu-people__grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cpu-people__tile:hover {
    transform: none;
  }
}
</style>
