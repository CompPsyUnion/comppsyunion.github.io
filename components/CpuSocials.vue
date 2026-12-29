<template>
  <ul class="cpu-socials" :class="`cpu-socials--${variant}`">
    <li v-for="item in items" :key="item.id" class="cpu-socials__item">
      <component
        :is="item.href ? 'a' : 'span'"
        :href="item.href || undefined"
        :target="isExternal(item.href) ? '_blank' : undefined"
        :rel="isExternal(item.href) ? 'noopener' : undefined"
        class="cpu-socials__link"
        :class="{ 'cpu-socials__link--text': !item.href }"
      >
        <span class="cpu-socials__icon" aria-hidden="true">
          <!-- IconPark 'outline' theme draws everything in currentColor -->
          <component
            :is="ICONS[item.id]"
            theme="outline"
            :size="18"
            :stroke-width="3"
          />
        </span>
        <span class="cpu-socials__label">{{ item.label }}</span>
        <span v-if="handle && item.handle" class="cpu-socials__handle">{{
          item.handle
        }}</span>
      </component>
    </li>
  </ul>
</template>

<script setup lang="ts">
/**
 * GitHub / WeChat / Discord / Blog (+ email) row. `variant="dark"` is for black
 * surfaces (hero, footer): steel text, yellow icons, yellow hover. `variant="ink"`
 * is for the yellow JOIN block: ink text and icons. WeChat has no public URL and
 * renders as plain text. Discord has no IconPark icon → an inline SVG mark.
 */
import { computed, defineComponent, h } from "vue";
import Github from "@icon-park/vue-next/es/icons/Github";
import Wechat from "@icon-park/vue-next/es/icons/Wechat";
import LinkOut from "@icon-park/vue-next/es/icons/LinkOut";
import Mail from "@icon-park/vue-next/es/icons/Mail";
import type { CpuSocialId } from "~/composables/useCpuSocials";

interface Props {
  variant?: "dark" | "ink";
  /** Which entries to list, in order. */
  ids?: CpuSocialId[];
  /** Show the GitHub handle after its label. */
  handle?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "dark",
  ids: () => ["github", "wechat", "discord", "blog"],
  handle: false,
});

const DiscordMark = defineComponent({
  name: "DiscordMark",
  inheritAttrs: false,
  setup() {
    return () =>
      h(
        "svg",
        {
          viewBox: "0 0 127.14 96.36",
          width: 18,
          height: 14,
          fill: "currentColor",
          "aria-hidden": "true",
          focusable: "false",
        },
        [
          h("path", {
            d: "M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72,72,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z",
          }),
        ],
      );
  },
});

const ICONS: Record<CpuSocialId, unknown> = {
  github: Github,
  wechat: Wechat,
  discord: DiscordMark,
  blog: LinkOut,
  email: Mail,
};

const socials = useCpuSocials();
const items = computed(() =>
  socials.value.filter((item) => props.ids.includes(item.id)),
);

const isExternal = (href?: string) => !!href && /^https?:\/\//.test(href);
</script>

<style scoped>
.cpu-socials {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm) var(--spacing-lg);
  margin: 0;
  padding: 0;
  list-style: none;
}

.cpu-socials__item {
  margin: 0;
  padding: 0;
}

.cpu-socials__item::before {
  content: none !important;
}

.cpu-socials__link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  font: 500 0.8125rem/1.4 var(--font-mono);
  letter-spacing: 0.02em;
  text-decoration: none;
  transition: color var(--transition-fast) var(--cpu-ease-out);
}

.cpu-socials__icon {
  display: inline-flex;
  align-items: center;
  color: var(--cpu-yellow);
  transition: transform 0.25s var(--cpu-ease-spring);
}

.cpu-socials__link:hover .cpu-socials__icon {
  transform: rotate(90deg);
}

.cpu-socials__label {
  word-break: keep-all; /* never split a CJK word (宁诺CPU) across lines */
}

.cpu-socials__handle {
  color: var(--cpu-yellow);
}

.cpu-socials--dark .cpu-socials__link {
  color: var(--cpu-steel);
}

.cpu-socials--dark .cpu-socials__link:hover {
  color: var(--cpu-yellow);
}

.cpu-socials--ink .cpu-socials__link,
.cpu-socials--ink .cpu-socials__icon,
.cpu-socials--ink .cpu-socials__handle {
  color: var(--cpu-ink);
}

.cpu-socials--ink .cpu-socials__link:hover {
  color: #4a4535;
}
</style>
