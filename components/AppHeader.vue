<template>
  <header class="header" :class="{ 'header--scrolled': scrolled }">
    <div class="container header__inner">
      <!-- Logo: the glasses-and-hair mark cropped out of the official square PNG -->
      <NuxtLink to="/" class="header__logo">
        <span class="header__logo-tile" aria-hidden="true">
          <img :src="logoSrc" alt="" class="header__logo-img" />
        </span>
        <div class="header__logo-text">
          <span class="header__logo-main">{{ t("nav.brand") }}</span>
          <span class="header__logo-sub">{{ t("nav.university") }}</span>
        </div>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav class="header__nav" :aria-label="t('nav.main')">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          class="header__link"
          :class="{ 'header__link--active': isActive(item.to) }"
        >
          {{ item.label }}
        </NuxtLink>
        <div class="header__controls">
          <LanguageSwitcher />
          <ColorModeToggle />
        </div>
      </nav>

      <!-- Mobile Menu Button -->
      <button
        type="button"
        class="header__toggle"
        @click="toggleMobileMenu"
        :aria-label="t('nav.toggleMenu')"
        :aria-expanded="mobileMenuOpen"
      >
        <span
          class="header__hamburger"
          :class="{ 'header__hamburger--open': mobileMenuOpen }"
        >
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>
    </div>

    <!-- Mobile Navigation -->
    <Transition name="mobile-menu">
      <nav
        class="header__mobile-nav"
        v-if="mobileMenuOpen"
        :aria-label="t('nav.mobile')"
      >
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          class="header__mobile-link"
          :class="{ 'header__mobile-link--active': isActive(item.to) }"
          @click="mobileMenuOpen = false"
        >
          {{ item.label }}
        </NuxtLink>
        <div class="header__mobile-controls">
          <LanguageSwitcher />
          <ColorModeToggle />
        </div>
      </nav>
    </Transition>
  </header>
</template>

<script setup lang="ts">
/**
 * Deliberate override of the layer's AppHeader — same markup and script,
 * patched for the brand: the logo tile shows the mark (CSS crop of the
 * official PNG), mono uppercase links, a yellow square as the active marker
 * and a 2px yellow rule once the page is scrolled.
 */
const route = useRoute();
const appConfig = useAppConfig();
const { t } = useI18n();

const logoSrc = computed(() => {
  const basePath =
    (useRuntimeConfig().app as { baseURL?: string }).baseURL || "/";
  const base = basePath.endsWith("/") ? basePath : basePath + "/";
  const src = appConfig.markuxt?.logo?.src || "/images/logo.png";
  return base + src.replace(/^\//, "");
});

const navigation = computed(() =>
  (appConfig.markuxt?.navigation || []).map((item) => ({
    to: item.to,
    label: t(item.labelKey),
  })),
);

const scrolled = ref(false);
const mobileMenuOpen = ref(false);

const isActive = (path: string) => {
  if (path === "/") {
    return route.path === "/";
  }
  return route.path.startsWith(path);
};

const handleScroll = () => {
  scrolled.value = window.scrollY > 20;
};

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: var(--header-bg);
  backdrop-filter: blur(10px);
  border-bottom: 2px solid transparent;
  transition: all 0.3s ease;
}

.header--scrolled {
  background: var(--header-bg-strong);
  box-shadow: var(--header-shadow);
  border-bottom-color: var(--cpu-yellow);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
  padding-left: var(--spacing-lg);
  padding-right: var(--spacing-lg);
}

/* Logo */
.header__logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.header__logo:hover {
  opacity: 0.8;
}

/* 40px tile cropping the 420×420 mark region (x 110–530, y 40–460 of the 640px PNG) */
.header__logo-tile {
  position: relative;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  overflow: hidden;
  background: #fcd202;
  box-shadow: 2px 2px 0 var(--cpu-yellow);
}

.header__logo-img {
  position: absolute;
  left: -10px;
  top: -4px;
  width: 61px;
  height: 61px;
  max-width: none;
  object-fit: contain;
}

.header__logo-text {
  display: flex;
  flex-direction: column;
}

.header__logo-main {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 400;
  line-height: 1;
  color: var(--color-primary);
}

.header__logo-sub {
  font-family: var(--font-mono);
  font-size: 0.625rem;
  font-weight: 500;
  color: var(--color-secondary);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* Desktop Navigation */
.header__nav {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.header__link {
  padding: 0.5rem 0.875rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-text);
  text-decoration: none;
  transition: all 0.2s ease;
  position: relative;
}

.header__link:hover {
  color: var(--color-primary);
  background: var(--nav-hover-bg);
}

.header__link--active {
  color: var(--color-secondary);
  font-weight: 700;
}

.header__link--active::after {
  content: none;
}

.header__link--active::before {
  content: "";
  position: absolute;
  top: 4px;
  left: 4px;
  width: 6px;
  height: 6px;
  background: var(--cpu-yellow);
  box-shadow: 0 0 0 1px var(--cpu-ink);
  transition: transform 0.25s var(--cpu-ease-spring);
}

.header__link--active:hover::before {
  transform: rotate(90deg) scale(1.3);
}

/* Desktop Controls (Language + Color Mode) */
.header__controls {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-left: var(--spacing-sm);
}

/* Mobile Toggle */
.header__toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
}

.header__hamburger {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.header__hamburger span {
  display: block;
  width: 24px;
  height: 3px;
  background: var(--color-primary);
  border-radius: 0;
  transition: all 0.3s ease;
}

.header__hamburger--open span:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}

.header__hamburger--open span:nth-child(2) {
  opacity: 0;
}

.header__hamburger--open span:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}

/* Mobile Navigation */
.header__mobile-nav {
  display: none;
  flex-direction: column;
  align-items: stretch;
  padding: var(--spacing-lg);
  background: var(--surface-raised);
  border-top: 2px solid var(--cpu-yellow);
  box-shadow: var(--header-shadow);
}

.header__mobile-controls {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-md);
}

.header__mobile-link {
  padding: var(--spacing-sm);
  padding-inline: var(--spacing-md);
  margin-top: var(--spacing-sm);
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text);
  text-decoration: none;
  transition: all 0.2s ease;
}

.header__mobile-link:hover,
.header__mobile-link.router-link-active {
  background: var(--color-bg);
  color: var(--color-secondary);
}

.header__mobile-link--active {
  background: var(--nav-hover-bg);
  color: var(--color-secondary);
}

/* Mobile Menu Transition */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Responsive */
@media (max-width: 1024px) {
  .header__logo-main {
    font-size: 1.125rem;
  }

  .header__nav {
    display: none;
  }

  .header__toggle {
    display: flex;
  }

  .header__mobile-nav {
    display: flex;
  }
}

@media (max-width: 640px) {
  .header__inner {
    padding-left: var(--spacing-md);
    padding-right: var(--spacing-md);
  }

  .header__logo-sub {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .header__link--active:hover::before {
    transform: none;
  }
}
</style>
