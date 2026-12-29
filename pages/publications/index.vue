<script setup lang="ts">
// Publications are not part of this site. The layer still registers the route,
// so shadow both page files with a 404 (belt-and-braces next to
// `nitro.prerender.ignore` in nuxt.config.ts): a client-side navigation to
// /publications shows the error page instead of the layer's empty listing.
throw createError({ statusCode: 404, statusMessage: "Not Found" });
</script>
