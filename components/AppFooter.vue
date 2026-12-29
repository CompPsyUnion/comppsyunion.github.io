<template>
  <footer class="footer">
    <div class="container footer__inner">
      <!-- Brand -->
      <div class="footer__brand">
        <div class="footer__logo">
          <img
            class="footer__sticker"
            :src="withBase('/images/cpu-logo.png')"
            alt=""
            width="56"
            height="56"
            loading="lazy"
            decoding="async"
          />
          <div class="footer__logo-text">
            <span class="footer__brand-name">{{ t("footer.brand") }}</span>
            <span class="footer__logo-sub">{{ t("footer.university") }}</span>
          </div>
        </div>
        <p class="footer__tagline">{{ t("footer.tagline") }}</p>
        <nav :aria-label="t('footer.follow')">
          <CpuSocials variant="dark" />
        </nav>
      </div>

      <!-- Quick Links -->
      <div class="footer__links">
        <h4 id="footer-quick-links" class="footer__heading">
          {{ t("footer.quickLinks") }}
        </h4>
        <nav class="footer__nav" aria-labelledby="footer-quick-links">
          <NuxtLink
            v-for="item in quickLinks"
            :key="item.to"
            :to="item.to"
            class="footer__link"
            >{{ t(item.labelKey) }}</NuxtLink
          >
        </nav>
      </div>

      <!-- Contact -->
      <div class="footer__contact">
        <h4 class="footer__heading">{{ t("footer.contact") }}</h4>
        <address class="footer__address">
          <p v-if="contactEmail">
            <a :href="`mailto:${contactEmail}`" class="footer__email">{{
              contactEmail
            }}</a>
          </p>
          <p class="footer__line">{{ t("cpu.social.wechat") }}</p>
          <p class="footer__line">
            <a
              :href="CPU_DISCORD_URL"
              target="_blank"
              rel="noopener"
              class="footer__link"
              >{{ t("cpu.social.discord") }}</a
            >
          </p>
        </address>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="footer__bottom">
      <div class="container footer__bottom-inner">
        <p class="footer__copyright">
          &copy; {{ currentYear }} {{ t("footer.copyright") }}
        </p>
        <p class="footer__disclaimer">{{ t("footer.disclaimer") }}</p>
        <div class="footer__external" v-if="externalUrl">
          <a
            :href="externalUrl"
            target="_blank"
            rel="noopener"
            class="footer__external-link"
          >
            {{
              t(
                appConfig.markuxt?.contact?.externalLabelKey ||
                  "footer.githubLink",
              )
            }}
            <LinkOut
              class="icon-inline"
              theme="outline"
              :size="12"
              fill="currentColor"
              :stroke-width="2"
            />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
/**
 * Deliberate override of the layer's AppFooter: black in both colour modes
 * with the logo sticker, the socials row, a mono contact column and the
 * student-society disclaimer — no lab "director" block.
 */
import LinkOut from "@icon-park/vue-next/es/icons/LinkOut";
import { CPU_DISCORD_URL } from "~/composables/useCpuSocials";

const { t } = useI18n();
const appConfig = useAppConfig();
const { withBase } = useBasePath();
const currentYear = new Date().getFullYear();

const contactEmail = computed(() => appConfig.markuxt?.contact?.email || "");
const externalUrl = computed(
  () => appConfig.markuxt?.contact?.externalUrl || "",
);

// Quick links from navigation config (exclude home)
const quickLinks = computed(() =>
  (appConfig.markuxt?.navigation || []).filter((item) => item.to !== "/"),
);
</script>

<style scoped>
.footer {
  background: var(--cpu-black);
  color: var(--cpu-paper);
  border-top: 2px solid var(--cpu-yellow);
  padding-top: var(--spacing-3xl);
  padding-bottom: var(--spacing-lg);
}

.footer__inner {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: var(--spacing-2xl);
}

/* Brand */
.footer__brand {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.footer__logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.footer__sticker {
  display: block;
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  object-fit: cover;
  transform: rotate(-3deg);
  box-shadow: 3px 3px 0 rgb(247 212 71 / 0.25);
}

.footer__logo-text {
  display: flex;
  flex-direction: column;
}

.footer__brand-name {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 800;
  line-height: 1.25;
}

.footer__logo-sub {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  opacity: 0.8;
  font-weight: 400;
  letter-spacing: 0.04em;
}

.footer__tagline {
  font-size: 0.9375rem;
  line-height: 1.6;
  opacity: 0.7;
  max-width: 360px;
  margin: 0;
}

.footer :deep(.cpu-socials--dark .cpu-socials__link) {
  color: var(--footer-link);
}

/* Links */
.footer__heading {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cpu-yellow);
  margin-bottom: var(--spacing-md);
}

.footer__nav {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.footer__link {
  font-size: 0.9375rem;
  color: var(--footer-link);
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer__link:hover {
  color: var(--cpu-yellow);
}

/* Contact */
.footer__address {
  font-style: normal;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--footer-link);
}

.footer__address p {
  margin-bottom: var(--spacing-sm);
}

.footer__line {
  margin: 0;
}

.footer__email {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  color: var(--cpu-yellow);
  text-decoration: none;
  word-break: break-all;
}

.footer__email:hover {
  text-decoration: underline;
}

/* Bottom Bar */
.footer__bottom {
  margin-top: var(--spacing-2xl);
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--footer-border);
}

.footer__bottom-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-md);
}

.footer__copyright {
  font-size: 0.8125rem;
  color: var(--footer-link-muted);
  margin: 0;
}

.footer__disclaimer {
  font-size: 0.8125rem;
  color: var(--footer-link-muted);
  max-width: 520px;
  margin: 0;
  flex: 1 1 320px;
  text-align: center;
}

.footer__external-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--footer-link-muted);
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer__external-link:hover {
  color: var(--cpu-yellow);
}

/* Responsive */
@media (max-width: 768px) {
  .footer {
    padding-top: var(--spacing-2xl);
  }

  .footer__inner {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
  }

  .footer__bottom-inner {
    flex-direction: column;
    text-align: center;
  }

  .footer__disclaimer {
    flex: none;
    text-align: center;
  }
}
</style>
