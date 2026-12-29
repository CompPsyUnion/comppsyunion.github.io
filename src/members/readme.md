---
# Member profiles — frontmatter guide. `_hidden` keeps this file out of every listing.
_hidden: true
---

Every profile is one Markdown file under `src/members/<category>/`, plus a
`<file>.zh-CN.md` variant that carries the Chinese name and body.

## Public profiles only

- List only people who are already public: speakers named in the public weekly-session
  archives, public members of the GitHub organisation, people named in official UNNC
  reports, and the Executive Committee rosters taken from the organisation's GitHub teams
  (see Sources).
- **No emails, phone numbers, ORCID, private links or photos of individuals.** Every
  profile uses the shared neutral avatar, `image: /images/avatar.svg`.
- Roles are written exactly as published and always carry the academic year they were
  current, e.g. `President, AY2026/27` or `Speaker, AY2025/26 weekly session`. Use the
  bare role `Member` when nothing more specific is public.
- Guest speakers are not listed unless they are CPU members.

## Frontmatter

```yaml
---
name: Robert He                        # Required — name as published
role: President, AY2026/27             # Group heading on the Members page; always dated
category: ec                           # Required — ec | tech (members.categories in nuxt.config.ts)
order: 1                               # Optional — sort within the category (lower = earlier)
github: hnrobert                       # Optional — GitHub handle; rendered as a profile link
interests:                             # Optional — shown as chips
  - Full-stack development
  - Open source
image: /images/avatar.svg              # Keep the shared avatar — no individual photos
---
```

The body is the biography shown under "About" on the profile page: two to four
sentences with the public facts and links to the sessions or repositories the person
contributed to, ending with a `GitHub: [@handle](…)` line when the profile is public
(the profile page itself renders no GitHub button — only the cards on the listing do).

## Chinese variant

`<file>.zh-CN.md` shares the route of `<file>.md` and overrides only the fields it
declares — typically `name` (the official Chinese name), `role`, `interests` and the
body. Everything else (`category`, `order`, `github`, `image`) is inherited, so do not
repeat it. Omit `name` when no Chinese name is published — never guess the characters
from pinyin.

```yaml
---
name: 何思源
role: 主席（2026/27 学年）
interests:
  - 全栈开发
  - 开源
  - Marp
---
```

Members who share a role in the English file must share the same translated role in the
Chinese file — the role is the heading of the Members page's sub-sections.

## Categories

| `category` | Group                  | Route           | Who                                                              |
| ---------- | ---------------------- | --------------- | ---------------------------------------------------------------- |
| `ec`       | Executive Committee    | `/members/ec`   | Executive Committee members, grouped by their dated role          |
| `tech`     | Tech Group             | `/members/tech` | Weekly-session speakers, contributors and other public members    |

The Publicity & Ideation Group (宣传策划部) has no member category: none of its members
is publicly listed. It still appears in the home page's "How we are organised" card; add
a category only once there are public profiles to show in it.

## Executive Committee

- One profile per person. A member who also spoke at a weekly session gets a single
  `ec` profile; the talks go in the biography.
- Each academic year has exactly two role strings, kept identical for everyone in the
  group because they become the sub-headings of `/members/ec`:
  `President, AY2026/27` / `主席（2026/27 学年）` for the president, and
  `Executive Committee, AY2026/27` / `主席团成员（2026/27 学年）` for everyone else.
  Only the President's title is public — never invent vice-president, secretary or
  treasurer titles.
- `order` numbers the current committee first (1–7 for AY2026/27), then the previous
  one (10–16 for AY2025/26). Within a year the president comes first. Leave a gap
  before the next year so a new member can be inserted.
- To add an EC member: create `src/members/ec/<given-family>.md` and its `.zh-CN.md`
  variant, copy the frontmatter of a colleague from the same year, set the next free
  `order`, add `github:` only for a public profile, and write the biography. The home
  page picks the committee up by itself: it shows every `ec` profile whose role carries
  the latest academic year found in the content.

## Tech Group

- Speakers of the current series: `Speaker, AY2026/27 weekly session` /
  `讲者（2026/27 学年周常）`; last year's: `Speaker, AY2025/26 weekly session`.
- Contributors who did not speak (WeChat-article authors, playground participants):
  `Contributor, AY2026/27` / `贡献者（2026/27 学年）`.
- Everyone else: `Member` / `成员`.
- `order` ranges: current-year speakers 20–29, current-year contributors 30–39, other
  members 40–49, earlier-year speakers 50–59.

## Sources

- The public weekly-session archives —
  [`2627-weekly-session`](https://github.com/CompPsyUnion/2627-weekly-session) and
  [`2526-weekly-session`](https://github.com/CompPsyUnion/2526-weekly-session) — name
  the speakers (English and Chinese) and date every talk.
- The owner-authored CPU glossary in
  [`translate-skill`](https://github.com/CompPsyUnion/translate-skill) gives the
  official English spelling of Executive Committee members' names (`Person-EC` rows).
- Public GitHub profiles and the public repositories of the
  [CompPsyUnion organisation](https://github.com/CompPsyUnion) (commit history, READMEs),
  and UNNC News.
- The AY2026/27 and AY2025/26 Executive Committee rosters follow the organisation's GitHub
  teams ("26-27 EC", "25-26 EC"). Those teams are private: never link to them, publish only
  the generic "Executive Committee, AY…" role unless a title is public, and add a person only
  when the owner has confirmed them.
