import type { Ref } from "vue";

/**
 * Reactive `prefers-reduced-motion` flag for JS-driven motion (canvas loops,
 * IntersectionObserver reveals). The layer's CSS kill-switch covers CSS
 * animation automatically; rAF loops must check this themselves.
 *
 * The media query is read in `onMounted` (not during setup) so the first
 * client render stays identical to the server markup — no hydration mismatch.
 * Register this before a component's own `onMounted` so the flag is already
 * correct when that hook runs. Stays in sync with OS changes until unmount.
 */
export function useReducedMotion(): Ref<boolean> {
  const reduced = ref(false);

  if (import.meta.client) {
    let media: MediaQueryList | null = null;
    const onChange = (event: MediaQueryListEvent) => {
      reduced.value = event.matches;
    };

    onMounted(() => {
      media = window.matchMedia("(prefers-reduced-motion: reduce)");
      reduced.value = media.matches;
      media.addEventListener("change", onChange);
    });

    onScopeDispose(() => {
      media?.removeEventListener("change", onChange);
    });
  }

  return reduced;
}
