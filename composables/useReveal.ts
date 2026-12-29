import type { Ref } from "vue";

/**
 * Scroll reveal for every `[data-reveal]` element under `root`.
 *
 * Progressive: the CSS in styles/_theme.css hides `[data-reveal]` only under
 * `html.js` (set by the layer before first paint), so without JavaScript
 * nothing is ever hidden. On mount, one IntersectionObserver reveals each
 * element once (`threshold 0.15`, `rootMargin '0px 0px -10% 0px'`) by adding
 * `.is-visible`; the stagger comes from `--i` on the element. Reduced motion
 * or a missing IntersectionObserver reveals everything immediately, and a 4 s
 * safety net makes sure no element can stay hidden (e.g. observers that never
 * fire in a headless or embedded browser).
 */
export function useReveal(root: Ref<HTMLElement | null>) {
  if (import.meta.server) return;

  let observer: IntersectionObserver | null = null;
  let safety: ReturnType<typeof setTimeout> | undefined;

  const revealAll = () => {
    root.value
      ?.querySelectorAll<HTMLElement>("[data-reveal]")
      .forEach((el) => el.classList.add("is-visible"));
  };

  onMounted(() => {
    const scope = root.value;
    if (!scope) return;

    const items = Array.from(
      scope.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (items.length === 0) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      revealAll();
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer?.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    for (const item of items) observer.observe(item);
    safety = setTimeout(revealAll, 4000);
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    if (safety) clearTimeout(safety);
  });
}
