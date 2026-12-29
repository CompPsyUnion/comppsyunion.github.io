---
# Position (recruitment) frontmatter guide. `_hidden` keeps this file out of the listing.
_hidden: true
---

The `/positions` route is the association's "Join us" page. One Markdown file per
recruitment listing under `src/positions/`, plus a `<file>.zh-CN.md` variant.

## Frontmatter

```yaml
---
title: "Member recruitment — every autumn and spring semester"  # Required
description: "Who we are looking for, and how to apply by email or WeChat."  # Optional — card excerpt
type: Students                        # Optional — free-form audience label shown as a badge
requirements:                         # Optional — rendered as a checklist on the detail page
  - An interest in software development, algorithm contests or machine learning.
email: computerpsychounion@nottingham.edu.cn  # Optional — renders the "Apply by email" button
---
```

## Body

What the groups do and how to apply. The detail page renders the body under
"About joining", the `requirements` list under "What we look for", and the email
button last, so do not repeat them in the body.

## Chinese variant

`<file>.zh-CN.md` overrides `title`, `description`, `type`, `requirements` and the
body; `email` is inherited from the default file.
