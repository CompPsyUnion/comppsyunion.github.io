---
# News frontmatter guide. `_hidden` keeps this file out of the listing.
_hidden: true
---

Dated posts about public events — weekly sessions, hackathons, festival booths,
competitions. One file per post under `src/news/`, named `YYYY-MM-DD-<slug>.md`, plus
a `<file>.zh-CN.md` variant with the Chinese title, description, tags and body.

## Frontmatter

```yaml
---
title: "UNNC 30H AI Hackathon: 100+ students, 26 projects, 30 hours"  # Required
date: '2026-04-03'   # Required — quoted YYYY-MM-DD string; drives the ordering of the listing
tags:                # Optional — up to a few chips
  - hackathon
  - ai
description: "One or two sentences shown as the card excerpt and used as the meta description."
---
```

- `date` must stay a quoted string: the listing drops any item whose `date` is not a
  string, and a card without a date shows no date tag at all.
- `description` is **not** inherited across locale files — write it in both the default
  and the Chinese file, or the Chinese card has no excerpt.
- Only publish what is already public (official UNNC reports, public repositories).
  Never link a private repository, and never copy access codes or internal addresses.

## Body

A short lede, then the details — a list or a table works well for session recaps. Link
the repositories and official articles the post is based on.

### Images

Place images under `src/public/images/` (WebP or JPEG, at most 300 KB each) and embed them
in a raw `<figure>` block with an absolute path, the intrinsic `width`/`height` and a
`<figcaption>` that credits the source and links the original article; never hot-link
images from other sites:

```html
<figure class="news-figure">
<img src="/images/<file>.jpg" alt="Alt text" width="1200" height="900" />
<figcaption>Photo: University of Nottingham Ningbo China — <a href="<article url>">source</a>, 3 April 2026.</figcaption>
</figure>
```

Use the HTML block rather than a Markdown image on its own line: the layer renders a
Markdown image as a block-level `<div>`, which the browser's HTML parser hoists out of
the surrounding `<p>`, and the reordered markup fails hydration (a console error and a
client-side re-render of that subtree).

## Chinese variant

`<file>.zh-CN.md` overrides `title`, `description`, `tags` and the body. Repeat the
`date` of the default file so every file is self-describing.

```yaml
---
date: '2026-04-03'
title: "UNNC 30H AI 黑客松：30 小时、逾百名学生、26 个可运行项目"
tags:
  - 黑客松
  - AI
description: "……"
---
```
