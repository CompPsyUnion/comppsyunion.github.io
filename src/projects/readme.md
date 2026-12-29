---
# Project frontmatter guide. `_hidden` keeps this file out of the listing.
_hidden: true
---

One Markdown file per public repository under `src/projects/`, plus a
`<file>.zh-CN.md` variant with the Chinese title, description and body. Only public
repositories of the [CompPsyUnion](https://github.com/CompPsyUnion) organisation are
listed — never link a private repository (visitors get a 404).

## Frontmatter

```yaml
---
title: Docker Tutorial            # Required
description: "One or two lines shown on the card and as the meta description."
status: maintained                # open | ongoing | completed | maintained (see below)
year: 2025                        # Optional — number, only when known
tags:                             # Optional — technology chips
  - Python
  - Docker
repo: docker-tutorial             # Optional — organisation-relative repository name
demo: https://comppsyunion.github.io/debate-timer/     # Optional — only live demo sites (never a 404)
license: MIT                      # Optional — only when the README states it
home_order: 3                     # Optional — 1-6 places the project on the home-page grid
---
```

## Status semantics

| `status`     | Label       | Meaning                                                   |
| ------------ | ----------- | --------------------------------------------------------- |
| `open`       | Open        | Accepting issues and pull requests — jump in              |
| `ongoing`    | Active      | In active use this academic year                          |
| `completed`  | Archived    | Finished — kept online for reference                      |
| `maintained` | Maintained  | Stable, with fixes when needed                            |

## Body

Two to four sentences on what the project is and how CPU uses it in its sessions and
events, then a short **Get started** list linking the repository and, when there is
one, the live demo. The detail page renders `repo`, `demo`, `tags` and `license` as
link buttons and chips above the body, so do not repeat them as a table.

## Chinese variant

`<file>.zh-CN.md` overrides `title`, `description` and the body; `status`, `year`,
`tags`, `repo`, `demo`, `license` and `home_order` are inherited from the default file.

```yaml
---
title: Docker 教程
description: "用一个真实的多容器 Flask + MySQL 应用学习 Docker 与 Docker Compose，在 GitHub Codespaces 里一条命令即可跑起来。"
---
```
