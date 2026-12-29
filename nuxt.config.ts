// https://nuxt.com/docs/api/configuration/nuxt-config
import { resolve } from 'path'

// Set before markuxt's nuxt.config is evaluated
process.env.MARKUXT_ROOT_DIR = process.env.MARKUXT_ROOT_DIR || 'src/'

export default defineNuxtConfig({
    // Keep the app source at the repo root so template-level layouts override markuxt's defaults.
    srcDir: '.',

    extends: ['@markuxt/markuxt'],

    // Load styles — edit styles/main.css or individual partials to customize
    css: ['~~/styles/main.css'],

    // Register global icon components (outside src/ to avoid Content scanning)
    plugins: ['~~/plugins/icons.ts'],

    // i18n — locales are auto-detected and registered by the markuxt layer
    // (from src/i18n/*.json); the consumer only needs defaultLocale here.
    i18n: {
        defaultLocale: 'en',
    },

    // Site-specific head. The icon entry shares rel + href with the layer's own
    // <link rel="icon">, so unhead dedupes them into a single tag; the preload
    // matches the @font-face in styles/_tokens.css (fonts are self-hosted).
    app: {
        head: {
            // Defaults for every document — notably the 404.html / 200.html shells,
            // which are emitted without the Nuxt app (and therefore without the
            // layout's useHead): pages override both through their own useHead.
            htmlAttrs: {
                lang: 'en',
            },
            title: 'Computer Psycho Union (CPU)',
            meta: [
                { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#faf9f5' },
                { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#0b0c11' },
            ],
            link: [
                { rel: 'icon', type: 'image/png', href: '/images/logo.png' },
                { rel: 'apple-touch-icon', sizes: '180x180', href: '/images/apple-touch-icon.png' },
                { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: '', href: '/fonts/archivo-black-latin-400-normal.woff2' },
            ],
        },
    },

    // Content directory — content lives directly in src/ (not src/content/).
    // Binary assets (images/videos/PDFs) are excluded from the content database
    // by the @markuxt/markuxt layer (content.ignores) so their base64 bytes
    // don't bloat api/_content/cache.*.json past GitHub Pages' 25MiB single-file
    // limit.
    content: {
        sources: {
            content: {
                driver: 'fs',
                base: resolve(process.cwd(), 'src'),
            },
        },
    },

    // Runtime app config (markuxt theme options).
    // Field contract: see node_modules/@markuxt/markuxt/app.config.d.ts
    appConfig: {
        markuxt: {
            // Official logo (640x640 PNG on a square #FCD202 field). The header
            // shows the glasses-and-hair mark cropped out of it with CSS.
            logo: {
                src: '/images/cpu-logo.png',
            },
            navigation: [
                { to: '/', labelKey: 'nav.home' },
                { to: '/members', labelKey: 'nav.members' },
                { to: '/projects', labelKey: 'nav.projects' },
                { to: '/news', labelKey: 'nav.news' },
                { to: '/positions', labelKey: 'nav.positions' },
            ],
            contact: {
                email: 'computerpsychounion@nottingham.edu.cn',
                externalUrl: 'https://github.com/CompPsyUnion',
                externalLabelKey: 'footer.githubLink',
            },

            // Member categories. `key` matches the `category:` field in
            // src/members/<key>/*.md; `labelKey` is an i18n key in
            // src/i18n/*.json. Array order = display / filter / sort order.
            // The Executive Committee (ec) is listed by academic year; tech
            // holds the Tech Group's speakers and contributors. The Publicity
            // & Ideation Group is one of the association's three bodies (see
            // the home About section) but has no publicly listed members, so
            // it has no member category.
            members: {
                categories: [
                    { key: 'ec', labelKey: 'members.ec', groupByRole: true },
                    { key: 'tech', labelKey: 'members.tech', groupByRole: true },
                ],
            },
        },
    },

    nitro: {
        // Safety net for pages rendered outside the Nuxt app (404.html, 200.html):
        // strips the layer's Google Fonts <link> tags from the final head.
        plugins: ['~~/plugins/nitro/head-cleanup.ts'],
        prerender: {
            // Publications are not part of this site. RegExp (not a string) so the rule
            // also holds when the site is built under a non-root app.baseURL.
            ignore: [/^(\/[^/]+)?\/publications(\/|$)/],
        },
    },
});
