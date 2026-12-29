<template>
  <main class="project-page" v-if="project">
    <!-- Decorative background -->
    <div class="project__bg">
      <div class="project__pattern"></div>
      <div class="project__shapes">
        <span class="project__shape project__shape--1"></span>
        <span class="project__shape project__shape--2"></span>
      </div>
    </div>

    <div class="container project-page__container">
      <!-- Back button -->
      <NuxtLink to="/projects" class="project__back">
        <ArrowLeft
          class="icon-inline"
          theme="outline"
          :size="16"
          fill="currentColor"
          :stroke-width="2"
        />
        {{ t("projects.backTo") }}
      </NuxtLink>

      <!-- Project Header -->
      <div class="project-header animate-fade-in-up">
        <div class="project-header__image-wrapper" v-if="projectImage">
          <ProgressiveImage
            :src="projectImage"
            :alt="project.title"
            mode="fluid"
          />
        </div>
        <div class="project-header__info">
          <span
            v-if="project.status"
            class="project-header__badge"
            :class="`badge-${project.status}`"
          >
            {{ statusLabel }}
          </span>
          <h1 class="project-header__name">{{ project.title }}</h1>
          <p v-if="project.year" class="project-header__year">
            {{ project.year }}
          </p>
        </div>
      </div>

      <!-- Meta bar: repository, live demo, tags, licence (CPU project frontmatter) -->
      <div
        v-if="
          project.repo ||
          project.demo ||
          project.tags?.length ||
          project.license
        "
        class="project-meta"
      >
        <a
          v-if="project.repo"
          :href="`https://github.com/CompPsyUnion/${project.repo}`"
          target="_blank"
          rel="noopener"
          class="btn btn-primary"
        >
          <Github
            class="icon-inline"
            theme="outline"
            :size="18"
            :stroke-width="3"
          />
          {{ t("projects.openGithub") }}
        </a>
        <a
          v-if="project.demo"
          :href="project.demo"
          target="_blank"
          rel="noopener"
          class="btn btn-secondary"
        >
          {{ t("projects.visitDemo") }}
          <LinkOut
            class="icon-inline"
            theme="outline"
            :size="14"
            :stroke-width="3"
          />
        </a>
        <dl class="project-meta__facts">
          <div
            v-if="project.tags && project.tags.length"
            class="project-meta__row"
          >
            <dt>{{ t("projects.tags") }}</dt>
            <dd>
              <span v-for="tag in project.tags" :key="tag" class="chip">{{
                tag
              }}</span>
            </dd>
          </div>
          <div v-if="project.license" class="project-meta__row">
            <dt>{{ t("projects.license") }}</dt>
            <dd>
              <span class="chip">{{ project.license }}</span>
            </dd>
          </div>
        </dl>
      </div>

      <!-- Project Content -->
      <div class="project-content">
        <!-- Description — only render when the body has renderable content;
             an empty .md parses to a { children: [] } AST that would otherwise
             make <ContentRenderer> dump its props as JSON. -->
        <div
          v-if="project.body?.children?.length"
          class="project-section animate-fade-in-up delay-200"
        >
          <div class="project-section__header">
            <FileStaff
              class="icon-inline"
              theme="outline"
              :size="20"
              fill="currentColor"
              :stroke-width="2.8"
            />
            <h2>{{ t("projects.aboutProject") }}</h2>
          </div>
          <div class="project-section__body project-section__body--content">
            <ContentRenderer :value="project" />
          </div>
        </div>
      </div>
    </div>
  </main>

  <!-- Not Found -->
  <div v-else class="not-found-page">
    <div class="container">
      <div class="not-found">
        <Help
          class="icon-inline"
          theme="outline"
          :size="80"
          fill="var(--color-accent)"
          :stroke-width="3"
        />
        <h1>{{ t("projects.notFound") }}</h1>
        <p>{{ t("projects.notFoundDesc") }}</p>
        <NuxtLink to="/projects" class="btn btn-primary">{{
          t("projects.browseAll")
        }}</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Deliberate override of the layer's project detail page (copy + patch):
 * (a) the status badge prints the translated label instead of the raw key;
 * (b) a meta bar under the header renders the CPU frontmatter `repo`, `demo`,
 *     `tags` and `license` as link buttons and chips. Everything else — the
 *     fetch, the 404, provide('contentId'), useHead — is the layer's.
 */
import ArrowLeft from "@icon-park/vue-next/es/icons/ArrowLeft";
import FileStaff from "@icon-park/vue-next/es/icons/FileStaff";
import Help from "@icon-park/vue-next/es/icons/Help";
import Github from "@icon-park/vue-next/es/icons/Github";
import LinkOut from "@icon-park/vue-next/es/icons/LinkOut";

const { t } = useI18n();
const { $i18n } = useNuxtApp();
const defaultLocale = useDefaultLocale();
const locale = computed(
  () => (route.query.lang as string) || ($i18n as any)?.locale?.value || "en",
);
const route = useRoute();
const config = useRuntimeConfig();

// Get project by file path
// For catch-all route [...slug], params.slug is an array
const slug = computed(() => {
  const slugParam = route.params.slug;
  return Array.isArray(slugParam) ? slugParam.join("/") : slugParam;
});

const { data: projectData } = await useAsyncData(
  `project-${slug.value}-${locale.value}`,
  async () => {
    try {
      const fullPath = `/projects/${slug.value}`;
      return await findOneContentDoc(fullPath, locale.value, defaultLocale);
    } catch (e) {
      console.error("Error fetching project:", e);
      return null;
    }
  },
  {
    watch: [slug, locale],
  },
);

const project = computed(() => projectData.value);

const statusLabel = computed(() => {
  const status = project.value?.status as string | undefined;
  if (!status) return "";
  const key = `projects.status${status.charAt(0).toUpperCase()}${status.slice(1)}`;
  return t(key);
});

// Provide content ID for ProseImg/ProseVideo to resolve relative asset paths
provide(
  "contentId",
  computed(() => project.value?._id || ""),
);

const projectImage = computed(() => {
  const resolved = resolveContentImage(
    project.value?.image,
    project.value?._id,
  );
  if (!resolved) return "";
  const basePath = (config.app as { baseURL?: string }).baseURL || "";
  if (!basePath || basePath === "/") return resolved;
  if (/^(https?:)?\/\//.test(resolved) || resolved.startsWith("data:"))
    return resolved;
  return basePath.replace(/\/+$/, "") + resolved;
});

useHead({
  title: computed(() =>
    project.value
      ? `${project.value.title} - ${t("site.shortName")}`
      : "Project Not Found",
  ),
  meta: computed(() => {
    const description =
      project.value?.description || project.value?.body
        ? typeof (project.value.description || project.value.body) === "string"
          ? (project.value.description || project.value.body)
              .substring(0, 160)
              .replace(/<[^>]*>/g, "")
          : `${t("site.shortName")} project`
        : `${t("site.shortName")} project page`;
    return [{ name: "description", content: description }];
  }),
});
</script>

<style scoped>
.project-page {
  min-height: 100vh;
  position: relative;
}

/* Page Container with top padding for fixed header */
.project-page__container {
  padding-top: 100px;
}

/* Background */
.project__bg {
  position: fixed;
  inset: 0;
  background: linear-gradient(
    180deg,
    var(--color-bg-alt) 0%,
    var(--color-bg) 100%
  );
  z-index: -2;
  pointer-events: none;
}

.project__pattern {
  position: absolute;
  inset: 0;
  background-image: var(--page-grid-pattern-strong);
  background-size: 40px 40px;
}

.project__shapes {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

/* Back Button */
.project__back {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--surface-frosted);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  transition: all var(--transition-base);
  margin-bottom: var(--spacing-xl);
}

.project__back:hover {
  background: var(--surface-brand);
  border-color: var(--surface-brand);
  color: var(--color-on-brand);
  transform: translateX(-3px);
}

/* Project Header */
.project-header {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-2xl);
  align-items: start;
  margin-bottom: var(--spacing-2xl);
}

.project-header__image-wrapper {
  position: relative;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.project-header__image {
  width: 100%;
  height: auto;
  display: block;
}

.project-header__info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.project-header__badge {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  align-self: flex-start;
}

.badge-ongoing {
  background: var(--status-ongoing-bg);
  color: var(--status-ongoing-text);
}

.badge-completed {
  background: var(--status-completed-bg);
  color: var(--status-completed-text);
}

.badge-open {
  background: var(--status-open-bg);
  color: var(--status-open-text);
}

.badge-maintained {
  background: var(--status-maintained-bg);
  color: var(--status-maintained-text);
}

.project-header__name {
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  line-height: 1.1;
  color: var(--color-primary);
  margin: 0;
}

.project-header__year {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

/* Content Area */
.project-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-3xl);
}

/* Project Sections */
.project-section {
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-md);
  overflow: hidden;
  transition: all var(--transition-base);
}

.project-section:hover {
  box-shadow: var(--shadow-lg);
  border-color: var(--color-primary);
}

.project-section__header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-lg) var(--spacing-xl);
  background: var(--surface-brand);
  border-bottom: 1px solid var(--color-border);
  color: var(--color-on-brand);
}

.project-section__header h2 {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 800;
  color: inherit;
  margin: 0;
}

.project-section__body {
  padding: var(--spacing-xl);
}

.project-section__body--content {
  padding: var(--spacing-xl);
  background: var(--surface-raised);
}

/* ContentRenderer Markdown Styling */
.project-section__body--content :deep(h2) {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--color-primary);
  margin-top: var(--spacing-lg);
  margin-bottom: var(--spacing-md);
}

.project-section__body--content :deep(h3) {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-primary);
  margin-top: var(--spacing-md);
  margin-bottom: var(--spacing-sm);
}

.project-section__body--content :deep(p) {
  font-size: 1rem;
  line-height: 1.8;
  color: var(--color-text);
  margin-bottom: var(--spacing-md);
}

.project-section__body--content :deep(ul) {
  list-style: none;
  padding-left: 0;
}

.project-section__body--content :deep(li) {
  padding-left: var(--spacing-md);
  margin-bottom: var(--spacing-sm);
  position: relative;
}

/* Task-list (checkbox) items use the checkbox as their marker, not the
   bullet, so they need much less left padding than normal list items. */
.project-section__body--content :deep(.task-list-item) {
  padding-left: 0;
}

.project-section__body--content :deep(li::before) {
  content: "";
  position: absolute;
  left: 0;
  top: 0.5em;
  width: 10px;
  height: 10px;
  background: var(--cpu-yellow);
  box-shadow: 0 0 0 1px var(--cpu-ink);
}

.project-section__body--content :deep(a) {
  color: var(--color-secondary);
  text-decoration: underline;
  text-decoration-color: var(--cpu-yellow);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.18em;
  transition: color var(--transition-fast);
}

.project-section__body--content :deep(a:hover) {
  color: var(--color-primary);
}

.project-section__body--content :deep(strong) {
  font-weight: 600;
  color: var(--color-primary);
}

/* Not Found */
.not-found-page {
  min-height: 60vh;
  display: flex;
  align-items: center;
}

.not-found {
  text-align: center;
  padding: var(--spacing-4xl) 0;
  max-width: 400px;
  margin: 0 auto;
}

.not-found h1 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 2.5rem);
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: var(--spacing-md);
}

.not-found p {
  font-size: 1rem;
  color: var(--color-text-muted);
  margin-bottom: var(--spacing-xl);
}
</style>
