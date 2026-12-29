# CPU Homepage — Computer Psycho Union (宁诺计算机爱好者协会)

The static website of **Computer Psycho Union (CPU, 宁诺计算机爱好者协会)**, the student-run
computer-science association of the University of Nottingham Ningbo China (UNNC). It is
published at <https://cpu.unnc.space> and mirrored at <https://comppsyunion.github.io/>, and
is built with [Nuxt 4](https://nuxt.com) and [@markuxt/markuxt](https://github.com/markuxt/markuxt)
0.1.41 — a Markdown-first layer that provides the page templates; this repository holds only
content, configuration, assets and the site-specific overrides.

> The CPU **blog** is a separate site and stays at <https://comppsyunion.github.io/.github/>.
> The association's open-source work lives in the [CompPsyUnion GitHub organisation](https://github.com/CompPsyUnion).

## What is on the site

| Route                                   | Section  | Content                                                                                                          |
| --------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------- |
| `/`                                     | Home     | Custom home page (hero, numbers, about, activities, projects, people)                                            |
| `/members`, `/members/<group>/<person>` | Members  | Public profiles only — the Executive Committee by academic year, then the Tech Group's speakers and contributors |
| `/projects`, `/projects/<slug>`         | Projects | The public repositories of the association, with live demos where they exist                                     |
| `/news`, `/news/<slug>`                 | News     | Dated posts about sessions, the hackathon, festival booths, competitions                                         |
| `/positions`, `/positions/join-cpu`     | Join us  | Recruitment: who we look for and how to apply                                                                    |

Every page is available in English and 简体中文 (switch in the header; the choice is kept in a
cookie). Publications are not part of this site: the layer's `/publications` routes are
excluded from the build and answer with the 404 page.

## Quick start

> **Prerequisites:** Node.js ≥ 24.15 and [pnpm](https://pnpm.io/) 11.

```bash
pnpm install --frozen-lockfile   # dependencies (also runs `nuxt prepare`)
pnpm dev                         # http://localhost:3000 (TMPDIR=/tmp is set by the script)
pnpm generate                    # static site → .output/public/
pnpm preview                     # serve the generated site locally
```

`nuxt generate` exits `0` even when a single route fails to render, so scan its log for
`ERROR`, `request error` and `undefined` before deploying (the Browserslist/caniuse-lite and
Rollup "A comment" warnings are expected).

## Project structure

Code lives at the repository root; `src/` is the Nuxt Content root and holds only Markdown,
the i18n dictionaries and static assets.

```text
├── pages/                      # Route overrides
│   ├── index.vue               #   custom home (hero, numbers, about, activities, projects, people, news, join)
│   ├── members/[...slug].vue   #   layer page + the dated role under the name (h2 section headings)
│   ├── projects/[...slug].vue  #   layer page + translated status badge and a repo / demo / tags / licence bar
│   ├── news/[...slug].vue      #   layer page + locale-aware "related news"
│   ├── positions/[...slug].vue #   layer page + h2 section headings (h1 → h2 → h3 outline)
│   └── publications/           #   404 for the disabled publications section
├── components/                 # Site components (Cpu*) and deliberate layer overrides
│   ├── Cpu*.vue                #   home sections, mega word, canvas chevron field, socials row
│   └── AppHeader, AppFooter, SectionTitle, MemberCard, NewsCard, LanguageSwitcher   # same-name replacements
├── composables/                # useBasePath (asset URLs honour app.baseURL), useReveal, useReducedMotion,
│                               # useCpuActivities, useCpuSocials
├── plugins/                    # icons.ts (global IconPark icons), head-cleanup.ts (drops the layer's Google
│   └── nitro/                  #   Fonts links); nitro/head-cleanup.ts does the same for 404.html / 200.html
├── styles/                     # main.css → _tokens.css (fonts, radii, shadows), _theme.css (light + dark colours,
│                               # global restyles of the layer components, reveal + mega-word + keyframes)
├── src/
│   ├── i18n/                   # en.json, zh-CN.json — every UI string, same keys in both
│   ├── members/<group>/        # profiles: <person>.md + <person>.zh-CN.md
│   ├── projects/               # repositories: <slug>.md + <slug>.zh-CN.md
│   ├── news/                   # posts: YYYY-MM-DD-<slug>.md + .zh-CN.md
│   ├── positions/              # recruitment listing (join-cpu.md)
│   └── public/
│       ├── images/             # logo, favicon, touch icon, neutral avatar, news photos
│       └── fonts/              # self-hosted Archivo Black + JetBrains Mono (no runtime font CDN)
├── nuxt.config.ts              # navigation, contact, member categories, head links, prerender rules
└── .github/workflows/          # deploy.yml (GitHub Pages), edgeone.yml (EdgeOne Pages)
```

Each content directory has a `readme.md` (hidden from the site) documenting its frontmatter.
Files under `src/public/_markuxt/` are regenerated on every build — never edit them.

A file in `pages/` or `components/` with the same name as a markuxt file replaces the layer's
version (the layer's sources are in `node_modules/@markuxt/markuxt/src/` for reference; never
edit them there). Components the site only restyles are not copied — their colours, radii and
shadows come from the CSS custom properties in `styles/`. The `SectionTitle` override renders the
page's `<h1>` by default (the layer's listing pages have no other heading); the custom home, whose
`<h1>` is the hero title, passes `level="2"`.

## Editing content

Content is Markdown with YAML frontmatter — see [CONTRIBUTING.md](CONTRIBUTING.md) and the
`readme.md` in each directory. The rules that matter most:

- **Only public information.** No personal contact details, private repositories, access
  links or internal addresses. A link to a private repository is a 404 for every visitor.
- **Members** are listed only if they are already public; a role is written as published and
  always carries the academic year (`President, AY2026/27`). Every profile uses the shared
  neutral avatar — no photos of individuals.
- **Projects** are public repositories of the organisation. `repo` is the repository name,
  `demo` only a live demo site, `home_order` (1–6) places a project on the home-page grid.
- **News** needs a quoted `date` (`'2026-04-03'`) — the listing drops items without one.
- **Bilingual files.** `<name>.md` is the English default; `<name>.zh-CN.md` is the Chinese
  variant and may be partial — fields it does not declare are inherited from the default
  (`title`/`description`/body must be translated, `date` is repeated). Keep every key of
  `src/i18n/en.json` present in `src/i18n/zh-CN.json` with real Chinese copy.
- **Images** go in `src/public/images/` (WebP or JPEG, at most 300 KB each) and are referenced
  as `/images/<file>`. Never hot-link; credit the source in a caption.

### Members and the Executive Committee

Profiles live in `src/members/<category>/` as `<person>.md` plus a `<person>.zh-CN.md`
variant (Chinese name, role, interests and biography; everything else is inherited).
`src/members/readme.md` is the frontmatter reference.

- `ec/` — the **Executive Committee (主席团)**: one profile per person, listed by academic year,
  current committee first. Only the President's title is public, so each year has exactly two
  role strings, identical for everyone in the group — `President, AY2026/27` and
  `Executive Committee, AY2026/27` (`主席（2026/27 学年）` / `主席团成员（2026/27 学年）`).
- `tech/` — the **Tech Group (技术部)**: weekly-session speakers (`Speaker, AY2026/27 weekly
session`), contributors (`Contributor, AY2026/27`) and other public members (`Member`).
- The **Publicity & Ideation Group (宣传策划部)** has no member category — none of its members
  is publicly listed. It still appears in the home page's "How we are organised" card.

**Adding an Executive Committee member:** create `src/members/ec/<given-family>.md` and its
`.zh-CN.md` variant, copy the frontmatter of a colleague from the same year, set `role`, the
next free `order` (ranges in `src/members/readme.md`) and `github:` (only a public profile),
then write two to four sentences with the public facts. The home page picks the committee up
by itself: its people section shows every `ec` profile whose role carries the latest academic
year found in the content.

**Sources used for the profiles:** the public weekly-session archives
([`2627-weekly-session`](https://github.com/CompPsyUnion/2627-weekly-session) and
[`2526-weekly-session`](https://github.com/CompPsyUnion/2526-weekly-session)), the CPU glossary
in [`translate-skill`](https://github.com/CompPsyUnion/translate-skill) (official English
spellings of members' names), public GitHub profiles and the organisation's public
repositories, and UNNC News. The AY2026/27 and AY2025/26 rosters follow the organisation's
GitHub teams ("26-27 EC", "25-26 EC"), which are private — the site lists the people, never the
teams; only the two President titles are public, everyone else appears as an Executive Committee
member of that year. Chinese names are published only when they appear in one of these sources;
they are never guessed from pinyin.

## Theming & motion

The brand is yellow `#f7d447` on ink `#111111`, with no rounded corners. Both colour modes
are complete: light is the association's Marp look (white cards on `#faf9f5` paper, yellow tag
blocks, hard offset shadows), dark is a machine-room black (`#0b0c11`) with the same yellow.
The mode follows the system preference until the visitor uses the header toggle.

- **Colours** — every token the layer reads is redefined in `styles/_theme.css`: light values in
  `:root`, dark values in `html[data-color-mode='dark']` (which out-specifies `:root`). Yellow is
  only ever text on black or a background under ink text: `--color-on-accent` is ink in both
  modes and `--color-on-secondary` is the readable text for `--color-secondary` fills (yellow on
  ink in light mode, ink on yellow in dark mode), so no pill, badge or button ever puts white on
  yellow. Mode-independent brand values live in the `--cpu-*` tokens (hero, footer and the JOIN
  block are black / yellow in both modes). The focus ring is ink in light mode and yellow in dark
  mode, except on the fixed-colour surfaces (hero, footer, error page: yellow; JOIN block: ink).
- **Typography and shape** — `styles/_tokens.css` declares the `@font-face` rules (Archivo Black
  for display, JetBrains Mono for mono; both self-hosted in `src/public/fonts/`, Latin subset,
  CJK falls back to Noto Sans SC / PingFang SC) and sets every `--radius-*` token to `0`; the
  `--shadow-*` tokens are hard offset shadows.
- **Restyling the layer** — components that are not overridden (listing pages, detail pages,
  colour toggle, prose) pick up the brand through the tokens plus the global rules at the end of
  `_theme.css` (buttons, list markers, focus ring, status filters, member cards). A component is
  copied into `components/` only when its markup has to change; the copy keeps the layer's
  class names so the same rules keep applying.
- **Motion** — the hero's chevron field is a client-only canvas (`CpuChevronField` inside
  `<ClientOnly>`, static SVG fallback): DPR capped at 2, pauses when the tab is hidden or the
  canvas leaves the viewport, colours read from `--cpu-field-*` and refreshed when
  `data-color-mode` changes. Scroll reveals are progressive (`html.js [data-reveal]`, revealed by
  `useReveal` with a 4 s safety net), the outlined→solid mega words wipe with `clip-path`, and
  `prefers-reduced-motion` turns all of it into static frames: one canvas frame, filled words,
  nothing hidden. Only `transform`, `opacity` and `clip-path` animate.
- **Base path** — every custom asset URL goes through `useBasePath().withBase()`, internal links
  through `<NuxtLink>`, so the site also builds under a sub-path
  (`NUXT_PUBLIC_BASE_URL=/<repo>/`).

## Deployment

Both workflows run `pnpm run generate` and upload `.output/public`.

- **GitHub Pages** — `.github/workflows/deploy.yml` on every push to `main`. The base URL is
  computed from the repository name (`/` for `*.github.io` repos, `/<repo>/` otherwise); the
  repository's Pages source must be set to _GitHub Actions_.
- **EdgeOne Pages** — `.github/workflows/edgeone.yml` uploads the same output as a direct
  upload (`main` → production, other branches → preview). It runs manually from the Actions
  tab; it needs the `EDGEONE_API_TOKEN` secret and takes the project name from the
  `EDGEONE_PROJECT_NAME` variable (default: the repository name).

The site uses the `no_prefix` i18n strategy: the prerendered HTML is English and the Chinese
locale is applied client-side, so there is no `/zh` URL to link to.

## Credits and licence

- Name and logo © Computer Psycho Union (宁诺计算机爱好者协会). `src/public/images/cpu-logo.png` is the
  official logo file; `logo.png` and `apple-touch-icon.png` are crops of its mark.
- Hackathon photo © University of Nottingham Ningbo China, from the UNNC News article
  ["UNNC Hosts 30-Hour AI Hackathon"](https://www.nottingham.edu.cn/en/science-engineering/news/article.aspx?id=a80aaa0e-0d11-4298-9275-d8256b2778cc&language=en-GB)
  (3 April 2026), reproduced with credit.
- Facts are taken from public sources: UNNC News, the university's
  [student societies list](https://www.nottingham.edu.cn/en/department-of-campus-life/student-engagement/organisations-and-societies.aspx)
  and [University Life](https://www.nottingham.edu.cn/en/university-life/home.aspx) pages, the
  Hello Festival 2026 event page, and the public repositories of
  [github.com/CompPsyUnion](https://github.com/CompPsyUnion) (including the weekly-session
  archives and the `translate-skill` glossary used for members' names).
- Fonts: [Archivo Black](https://github.com/googlefonts/archivo-black) and
  [JetBrains Mono](https://www.jetbrains.com/lp/mono/), both under the SIL Open Font License 1.1,
  obtained as WOFF2 from [Fontsource](https://fontsource.org/).
- Site code: Apache-2.0, as the markuxt template it derives from (see [LICENSE](LICENSE)).

CPU is a student society of the University of Nottingham Ningbo China; this site is not an
official University publication.
