<template>
  <div class="lang-switcher" role="group" :aria-label="t('nav.language')">
    <button
      v-for="loc in availableLocales"
      :key="loc.code"
      type="button"
      class="lang-switcher__btn"
      :class="{ 'lang-switcher__btn--active': loc.code === activeLocale }"
      :aria-pressed="loc.code === activeLocale"
      :aria-label="loc.name"
      @click="switchLocale(loc.code)"
    >
      {{ labels[loc.code] ?? loc.name }}
    </button>
  </div>
</template>

<script setup lang="ts">
// Deliberate override of the layer's LanguageSwitcher: short square labels
// (EN / 中文) + aria-pressed. The logic is the layer's, unchanged:
//
// Read the locale from the GLOBAL i18n instance rather than `useI18n()`.
// On static hosting with `no_prefix`, the local composer that `useI18n()`
// returns doesn't inherit the client-applied locale reliably — its `locale`
// ref stays at the prerendered default while the global (which `t()` falls
// back to) has switched. `nuxtApp.$i18n` is the global instance, so the
// switcher's active state matches the locale actually being rendered.

const { t } = useI18n();
const i18n = useNuxtApp().$i18n as {
  locale: { value: string };
  locales: { value: Array<{ code: string; name: string }> };
  setLocale: (code: string) => void;
};

const labels: Record<string, string> = { en: "EN", "zh-CN": "中文" };

const availableLocales = computed(() => i18n?.locales?.value ?? []);
const currentLocale = computed(() => i18n?.locale?.value ?? "");

// Static HTML is prerendered in the default locale, but the visitor's saved
// locale (i18n_locale cookie / ?lang=) isn't known until the client runs.
// Rendering the default as "active" during SSR would flash the wrong
// selection for non-default users. So NO button is active until the
// component mounts on the client; by then the i18n-fouc plugin has applied
// the saved locale and this computed reactivity lights up the right button.
// SSR and the first client render both yield '' → no hydration mismatch.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
const activeLocale = computed(() => (mounted.value ? currentLocale.value : ""));

function switchLocale(code: string) {
  i18n?.setLocale?.(code);
}
</script>

<style scoped>
.lang-switcher {
  display: flex;
  align-items: center;
  gap: 2px;
  background: var(--surface-frosted);
  padding: 2px;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
}

.lang-switcher__btn {
  padding: 0 8px;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 26px;
  height: 26px;
  color: var(--color-text-muted);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.lang-switcher__btn:hover {
  color: var(--color-text);
}

.lang-switcher__btn--active {
  background: var(--color-secondary);
  color: var(--color-on-secondary);
}

.lang-switcher__btn--active:hover {
  background: var(--surface-brand);
  color: var(--color-on-brand);
}
</style>
