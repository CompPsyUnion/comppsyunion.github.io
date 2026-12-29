// Fonts are self-hosted (src/public/fonts/, see styles/_tokens.css); never fetch
// Google Fonts. The layer's app.head.link array is concatenated with ours and
// cannot be edited from config, so drop its Google Fonts <link> tags when unhead
// resolves the head (the same hook runs on the server and in the browser).
const BLOCKED = /fonts\.googleapis\.com|fonts\.gstatic\.com/;

interface HeadTag {
  tag: string;
  props?: Record<string, unknown>;
}

export default defineNuxtPlugin((nuxtApp) => {
  const head = injectHead(nuxtApp);
  if (!head?.hooks) return;
  head.hooks.hook("tags:resolve", (ctx: { tags: HeadTag[] }) => {
    ctx.tags = ctx.tags.filter(
      (tag) =>
        !(tag.tag === "link" && BLOCKED.test(String(tag.props?.href ?? ""))),
    );
  });
});
