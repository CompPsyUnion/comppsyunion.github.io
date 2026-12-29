/**
 * Prefix asset URLs with the app's base URL (`app.baseURL`), so every custom
 * image/font href keeps working when the site is built under a sub-path
 * (`NUXT_PUBLIC_BASE_URL=/<repo>/`). Internal navigation goes through
 * `<NuxtLink>`, which the router prefixes itself; this helper is for plain
 * `<img src>` / `<a href>` to static files.
 *
 * Must be called in setup (Nuxt context): `const { withBase } = useBasePath()`.
 */
export function useBasePath() {
  const config = useRuntimeConfig();
  const raw = (config.app as { baseURL?: string }).baseURL || "/";
  const base = raw.endsWith("/") ? raw : `${raw}/`;

  /** Absolute web/data URLs, hashes and mailto/tel links pass through untouched. */
  const withBase = (path: string): string => {
    if (!path) return path;
    if (
      /^(https?:)?\/\//.test(path) ||
      /^(data|mailto|tel):/.test(path) ||
      path.startsWith("#")
    )
      return path;
    return base + path.replace(/^\//, "");
  };

  return { base, withBase };
}
