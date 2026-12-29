// Nitro-side companion of plugins/head-cleanup.ts, registered from nuxt.config.ts
// (`nitro.plugins`). The 404 page and the SPA fallback shell (200.html) are
// rendered WITHOUT the Nuxt app's plugins, so the unhead hook never runs for
// them and the layer's Google Fonts <link> tags would survive there. Filter
// the final head of every rendered response as a safety net — fonts are
// self-hosted (src/public/fonts/), nothing may fetch Google Fonts at runtime.
const BLOCKED =
  /<link[^>]*href="https:\/\/fonts\.(?:googleapis|gstatic)\.com[^"]*"[^>]*>/g;

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("render:html", (html: { head: string[] }) => {
    html.head = html.head.map((chunk) => chunk.replace(BLOCKED, ""));
  });
});
