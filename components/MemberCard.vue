<template>
  <article class="member-card">
    <!-- Stretched link: the whole card is clickable WITHOUT nesting <a> inside
         <a> (the GitHub link below is a sibling, lifted above the overlay).
         Keeps `member._path` so the prerender crawler finds every profile. -->
    <NuxtLink
      :to="memberLink"
      class="member-card__link"
      :aria-label="member.name"
    />
    <img
      class="member-card__avatar"
      :src="avatarSrc"
      alt=""
      width="96"
      height="96"
      loading="lazy"
      decoding="async"
    />
    <div class="member-card__content">
      <h3 class="member-card__name">{{ member.name }}</h3>
      <p class="member-card__role">{{ member.role || member.title }}</p>
      <p v-if="formattedInterests" class="member-card__interests">
        {{ formattedInterests }}
      </p>
      <a
        v-if="member.github"
        :href="`https://github.com/${member.github}`"
        target="_blank"
        rel="noopener"
        class="member-card__gh"
        :aria-label="`${t('members.github')}: ${member.github}`"
      >
        <i class="cpu-marker" aria-hidden="true"></i>
        <Github theme="outline" :size="18" :stroke-width="3" />
        <span class="member-card__handle">{{ member.github }}</span>
      </a>
    </div>
  </article>
</template>

<script setup lang="ts">
/**
 * Deliberate override of the layer's MemberCard (same `member` prop): a
 * square avatar tile (the shared yellow-triangle avatar), name, role and
 * interests in one row, a GitHub link when the profile is public. No
 * mail / Scholar / ORCID overlays — this site publishes no contact details.
 */
import Github from "@icon-park/vue-next/es/icons/Github";

interface Member {
  name: string;
  role?: string;
  title?: string;
  github?: string;
  image?: string;
  interests?: string[];
  category?: string;
  order?: number | string;
  _path?: string;
  _id?: string;
}

interface Props {
  member: Member;
}

const props = defineProps<Props>();

const { t } = useI18n();
const { withBase } = useBasePath();

const avatarSrc = computed(() => {
  const resolved = props.member.image
    ? resolveContentImage(props.member.image, props.member._id)
    : "";
  return withBase(resolved || "/images/avatar.svg");
});

const formattedInterests = computed(() => {
  if (!props.member.interests) return "";
  return props.member.interests.slice(0, 3).join(" · ");
});

const memberLink = computed(() => {
  if (props.member._path) return props.member._path;
  return `/members/${props.member.name?.toLowerCase().replace(/\s+/g, "-") || ""}`;
});
</script>

<style scoped>
.member-card {
  position: relative;
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: var(--spacing-lg);
  align-items: center;
  height: 100%;
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-lg);
  transition:
    transform var(--transition-base) var(--cpu-ease-out),
    box-shadow var(--transition-base) var(--cpu-ease-out),
    border-color var(--transition-base) var(--cpu-ease-out);
}

.member-card__link {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.member-card:hover {
  border-color: var(--color-primary);
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-lg);
}

.member-card__avatar {
  display: block;
  width: 96px;
  height: 96px;
  object-fit: cover;
  box-shadow: 3px 3px 0 var(--cpu-yellow);
}

.member-card__content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  min-width: 0;
}

.member-card__name {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 800;
  line-height: 1.25;
  color: var(--color-primary);
  margin: 0;
  overflow-wrap: anywhere;
}

.member-card__role {
  font: 700 0.75rem/1.4 var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-secondary);
  margin: 0;
}

.member-card__interests {
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-text-muted);
  margin: 0;
}

.member-card__gh {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: var(--spacing-xs);
  font: 700 0.75rem/1.5 var(--font-mono);
  color: var(--color-text);
  text-decoration: none;
}

.member-card__gh .cpu-marker {
  width: 6px;
  height: 6px;
}

.member-card__gh:hover .cpu-marker {
  transform: rotate(90deg) scale(1.3);
}

.member-card__gh:hover {
  text-decoration: underline;
  text-decoration-color: var(--cpu-yellow);
  text-decoration-thickness: 2px;
}

.member-card__handle {
  word-break: break-all;
}

@media (max-width: 479px) {
  .member-card {
    grid-template-columns: 64px 1fr;
    gap: var(--spacing-md);
    padding: var(--spacing-md);
  }

  .member-card__avatar {
    width: 64px;
    height: 64px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .member-card:hover {
    transform: none;
  }
}
</style>
