# Content Guide

This guide explains how to edit the content of the CPU homepage — the site of **Computer
Psycho Union (CPU, 宁诺计算机爱好者协会)** built with [Nuxt 4](https://nuxt.com) and
[@markuxt/markuxt](https://github.com/markuxt/markuxt). Code lives at the repository root;
`src/` is the Nuxt Content root and holds only Markdown, the i18n dictionaries and static
assets. Each content directory also has its own `readme.md` with the exact frontmatter
reference — this page is the overview.

## Directory Structure

```bash
src/
├── i18n/                     # UI strings: en.json, zh-CN.json (same keys in both)
├── members/                  # Public profiles, one folder per group
│   ├── ec/                   # Executive Committee (主席团), by academic year
│   ├── tech/                 # Tech Group (技术部): speakers, contributors, members
│   └── readme.md
├── projects/                 # Public repositories of the organisation + readme.md
├── news/                     # Dated posts about public events + readme.md
├── positions/                # The "Join us" recruitment page + readme.md
└── public/
    ├── images/               # logo, favicon, neutral avatar, news photos
    └── fonts/                # self-hosted Archivo Black + JetBrains Mono
```

## Content Types

| Route                            | Directory        | Key fields                                                                                 | Guide                  |
| -------------------------------- | ---------------- | ------------------------------------------------------------------------------------------ | ---------------------- |
| `/members/<group>/<slug>`        | `src/members/`   | `name`, `role` (dated), `category`, `order`, `github`, `interests`                         | `members/readme.md`    |
| `/projects`, `/projects/<slug>`  | `src/projects/`  | `title`, `description`, `status`, `year`, `tags`, `repo`, `demo`, `license`, `home_order` | `projects/readme.md`   |
| `/news`, `/news/<slug>`          | `src/news/`      | `title`, `date` (quoted `YYYY-MM-DD`), `tags`, `description`                               | `news/readme.md`       |
| `/positions`, `/positions/<slug>` | `src/positions/` | `title`, `description`, `type`, `requirements`, `email`                                     | `positions/readme.md`  |

Publications are not part of this site (`/publications` answers with the 404 page).

## Rules that matter most

- **Only public information.** No personal contact details, private repositories, access
  codes or internal addresses. A link to a private repository is a 404 for every visitor.
- **Members** are listed only if they are already public; a role is written as published and
  always carries the academic year (`President, AY2026/27`). Every profile uses the shared
  neutral avatar — no photos of individuals. The Executive Committee is listed by academic
  year with one profile per person; a member who also spoke at a weekly session is listed
  under the Committee, not under the speakers.
- **Projects** are public repositories of the [CompPsyUnion](https://github.com/CompPsyUnion)
  organisation. `demo` must be a live demo site (check it returns 200); `license` only when
  the repository states it.
- **News** needs a quoted `date`; the listing drops items without one. Credit photo sources
  in a caption and link the original article.
- **Facts** come from public sources (official UNNC pages, the organisation's public
  repositories). If a fact is not public, leave it out rather than guessing.

## Adding new content

1. Find the directory of the content type and read its `readme.md`.
2. Create a new `.md` file (copy the frontmatter of an existing file).
3. Fill in the fields and write the Markdown body.
4. Commit and push — changes deploy automatically.

To hide a file from a listing, set `_hidden: true` in its frontmatter.

## Images

Images go in `src/public/images/` (WebP or JPEG, at most 300 KB each), referenced with an
absolute path inside a raw `<figure>` block that credits the source (see
`src/news/readme.md`). Never hot-link images from other sites; use lowercase, hyphenated
filenames.

## Internationalization (i18n)

The site is available in English (`en`, the default) and Simplified Chinese (`zh-CN`); the
choice is made in the header and kept in a cookie.

### UI strings

All UI strings live in `src/i18n/`: `en.json` and `zh-CN.json`. Keep the dot-namespaced keys
identical in both files and write real Chinese copy (not English left-overs).

### Content locale

Localize a Markdown file by adding a locale suffix: `page.md` is the English default and
`page.zh-CN.md` the Chinese variant. The variant may be partial — fields it does not declare
are inherited from the default file.

```bash
src/members/ec/
  robert-he.md            # English (default)
  robert-he.zh-CN.md      # Chinese name, role and biography
```

## Deployment

Content changes are deployed automatically when pushed to the `main` branch via GitHub
Actions (see the README for both workflows).
