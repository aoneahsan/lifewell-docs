import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import codeColours from './plugins/code-colours';
import ecosystemCopy from './plugins/ecosystem-copy';
import sitePages, {withLastmod, withoutLocale} from './plugins/site-pages';
import {darkCodeTheme, lightCodeTheme} from './src/data/codeThemes';
import {OTHER_PLATFORMS} from './src/data/platforms';
import {seoRedirects} from './plugins/seo-redirects';

const SITE_URL = 'https://docs.lifewellapp.com';
const LOCALES = ['en', 'zh-Hans', 'hi', 'es', 'ar', 'fr', 'pt-BR', 'ru', 'ja', 'ur'];
/** The language this build is for. Docusaurus reads this file once for each, and sets it first. */
const LOCALE = process.env.DOCUSAURUS_CURRENT_LOCALE ?? 'en';
/** These bring their own letters; the others are set in the device's. Only the page's own language loads any. */
const LOCALES_WITH_A_FACE = ['zh-Hans', 'hi', 'ar', 'ur', 'ja', 'ru'];
const APP_URL = 'https://lifewellapp.com';
const GITHUB_REPO = 'https://github.com/aoneahsan/lifewell-docs';
const BLOG_PATH = '/blog';
// Addresses search engines still request (lifewell-docs#1): the 2.x pages and the retired topic pages.
// `yarn build` then checks every one of them in the output (plugins/seo-contract.ts).
const SEO_REDIRECTS = seoRedirects(__dirname);

/** The showcase pages written or reordered on 2026-12-19; the others still read as they did on 2026-11-25. */
const ROSTER_PAGES_OF_DECEMBER = new Set(['/ecosystem', '/ecosystem/aoneahsan-portfolio', '/ecosystem/slackvault']);

const config: Config = {
  title: 'LifeWell',
  tagline: 'Keep the people and moments of your life in one place — and everything around them.',
  favicon: 'img/favicon-robin.ico',

  future: {
    v4: true,
    faster: true,
  },

  url: SITE_URL,
  baseUrl: '/',

  organizationName: 'aoneahsan',
  projectName: 'lifewell-docs',

  onBrokenLinks: 'throw',

  // Every page is `<route>/index.html`: GitHub Pages then 301s `/x` to `/x/`. With `false` it served `x.html`
  // and 404ed every slashed link to it (SA-P26).
  trailingSlash: true,

  i18n: {
    defaultLocale: 'en',
    locales: LOCALES,
    // The product writes en-GB (Story Bible §4): dates read "8 September 2026".
    localeConfigs: {
      en: {htmlLang: 'en-GB', label: 'English'},
      'zh-Hans': {htmlLang: 'zh-Hans', label: '简体中文'},
      hi: {htmlLang: 'hi', label: 'हिन्दी'},
      es: {htmlLang: 'es', label: 'Español'},
      ar: {htmlLang: 'ar', label: 'العربية', direction: 'rtl'},
      fr: {htmlLang: 'fr', label: 'Français'},
      'pt-BR': {htmlLang: 'pt-BR', label: 'Português (Brasil)'},
      ru: {htmlLang: 'ru', label: 'Русский'},
      ja: {htmlLang: 'ja', label: '日本語'},
      ur: {htmlLang: 'ur', label: 'اردو', direction: 'rtl'},
    },
  },

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],
  // What waits below the first screens gets its true size in turns, once the page answers.
  clientModules: ['./src/clientModules/layOutInTurns.ts'],

  plugins: [
    // `/sitemap` and `/feed` for people, and `/feed.xml` beside `/sitemap.xml` for machines.
    sitePages({blogPath: BLOG_PATH}),
    // The other products' texts of this language only, and the code highlighter only where there is code.
    ecosystemCopy,
    codeColours,
    [
      // The 2.x documentation lived under /docs/**. 3.0.0 moved the docs to the
      // site root (see `routeBasePath` below), so every old address is redirected
      // rather than 404ed. A page whose 2.x subject no longer exists — the
      // old data-model pages, the removed-platform pages, the extension how-tos — points
      // at the page that now tells the truth about it.
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {to: '/intro', from: ['/docs', '/docs/intro']},
          {to: '/blog/documentation-rewritten-for-3-0-0', from: ['/blog/launching-lifewell-docs']},
          {to: '/getting-started/install-web', from: ['/docs/getting-started/install-web']},
          {to: '/getting-started/install-android', from: ['/docs/getting-started/install-android']},
          {to: '/getting-started/first-run', from: ['/docs/getting-started/first-time-setup']},
          {to: '/getting-started/tour', from: ['/docs/getting-started/quickstart-tour']},
          {to: '/domains/health', from: ['/docs/health/overview']},
          {to: '/domains/mind', from: ['/docs/health/mental-health']},
          {to: '/domains/stages', from: ['/docs/baby/overview', '/docs/health/pregnancy']},
          {to: '/domains/people', from: ['/docs/family/overview']},
          {to: '/domains/memories', from: ['/docs/memories-and-notes/memories']},
          {to: '/domains/everyday', from: ['/docs/memories-and-notes/notes']},
          // Sharing became the seventh AREA in 3.22.0, so it moved out of
          // /features. Both its old addresses come here rather than 404ing:
          // the 3.0.0 one, and the 2.x /docs/ form of it.
          {to: '/domains/sharing', from: ['/docs/family/data-sharing', '/docs/profile-and-settings/data-sharing', '/docs/community/partner-features', '/features/sharing', '/docs/features/sharing']},
          {to: '/features/maps', from: ['/docs/maps/overview']},
          {to: '/features/community-and-chats', from: ['/docs/community/communities', '/docs/community/chats']},
          {to: '/features/professionals', from: ['/docs/community/consultations']},
          {to: '/features/blood-donation', from: ['/docs/profile-and-settings/blood-donor']},
          {to: '/features/reminders', from: ['/docs/profile-and-settings/reminders', '/docs/mobile/push-notifications']},
          {to: '/features/tools', from: ['/docs/tools/overview']},
          {to: '/plans', from: ['/docs/profile-and-settings/premium-and-payments', '/docs/faq/billing']},
          {to: '/your-data/export', from: ['/docs/memories-and-notes/google-drive-sync']},
          {to: '/your-data/delete', from: ['/docs/profile-and-settings/security']},
          {to: '/your-data/where-it-lives', from: ['/docs/concepts/offline-first-design', '/docs/mobile/offline-usage']},
          {to: '/concepts/architecture', from: ['/docs/concepts/architecture', '/docs/concepts/multi-platform-strategy']},
          {to: '/concepts/data-model', from: ['/docs/concepts/data-model', '/docs/reference/data-model', '/docs/concepts/wellness-scoring']},
          {to: '/concepts/privacy-and-security', from: ['/docs/concepts/privacy-and-security', '/docs/faq/privacy', '/docs/faq/health-data']},
          {to: '/concepts/appearance', from: ['/docs/concepts/theming-system', '/docs/profile-and-settings/theme-customizer']},
          {to: '/platforms/web', from: ['/docs/reference/browser-compatibility']},
          {to: '/platforms/android', from: ['/docs/mobile/android', '/docs/mobile/overview']},
          {to: '/platforms/ios', from: ['/docs/mobile/ios']},
          {to: '/platforms/browser-extension', from: ['/docs/extension/overview', '/docs/extension/install', '/docs/extension/quick-tracking', '/docs/extension/wellness-reminders', '/docs/getting-started/install-extension']},
          {to: '/admin', from: ['/docs/admin/overview']},
          {to: '/reference/integrations', from: ['/docs/reference/third-party-integrations', '/docs/reference/env-variables', '/docs/about/tech-stack']},
          {to: '/faq', from: ['/docs/faq/general', '/docs/faq/troubleshooting']},
          {to: '/about/the-developer', from: ['/docs/about/about-the-developer', '/about']},
          {to: '/about/changelog', from: ['/docs/about/changelog']},
          {to: '/about/contributing', from: ['/docs/about/contributing']},
          ...SEO_REDIRECTS,
        ],
      },
    ],
    [
      // Local search. The site shipped with none at all, which for documentation
      // is a missing feature rather than a missing nicety.
      // The package name, never require.resolve(): Docusaurus ships the site config to the browser, and a resolved
      // path would publish this machine's folders in main.js (the site-pages gate fails the build if it does).
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexBlog: true,
        indexPages: true,
        docsRouteBasePath: '/',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  headTags: [
    { tagName: 'meta', attributes: { name: 'yandex-verification', content: 'bfb02722189028cf' } },
    { tagName: 'meta', attributes: { name: 'yandex-verification', content: '729d536cf87473b5' } },
    {
      tagName: 'meta',
      attributes: {
        name: 'author',
        content: 'Ahsan Mahmood (aoneahsan)',
      },
    },
    // 🔴 NO SITE-WIDE `rel=canonical` HERE. It used to point every page at
    // SITE_URL, and Docusaurus ALSO emits a correct self-referential canonical —
    // so all 44 pages shipped two canonicals, the second declaring them
    // duplicates of the homepage. Measured in build/ on 2026-09-08. The
    // per-page tag is the right one; adding a static one can only conflict.
    {tagName: 'link', attributes: {rel: 'alternate', type: 'application/rss+xml', title: 'LifeWell documentation feed', href: '/feed.xml'}},
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // 🔴 THE DOCS LIVE AT THE SITE ROOT, AND THAT IS LOAD-BEARING.
          // The app links to https://docs.lifewellapp.com/reference/export-format
          // (src/features/export/components/states.tsx). That link already ships,
          // so the path is fixed: with the default `docs` base the page would be
          // at /docs/reference/export-format and the shipped link would 404.
          routeBasePath: '/',
          // `docs/` is BOTH the published content dir and the home of the
          // fixed-path internal file docs/MANUAL-TASKS.md. Keep the path (the
          // global rule fixes it) but never publish it — this repo is public.
          // NOTE: `exclude` REPLACES the plugin defaults, so they are restated.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
            // docs/PACKAGES.md is the fleet's fixed-path dependency record, never a published page.
            'PACKAGES.md',
            // docs/search-consoles/ is the fleet's fixed-path record of search-console work (fix-log.md), never a page.
            'search-consoles/**',
            'i18n/**',
          ],
          editUrl: `${GITHUB_REPO}/edit/main/`,
          showLastUpdateTime: true,
          // Off: the git author is a person's name, and the site speaks as the LifeWell team.
          showLastUpdateAuthor: false,
        },
        blog: {
          blogDescription: 'Updates and release notes from the LifeWell team: what changed in the app and these docs, why it changed, and what it means for the record you keep.',
          showReadingTime: true,
          // A post's last update comes from git: its sitemap lastmod. No name is shown.
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
            title: 'LifeWell Documentation Blog',
            description: 'Updates, release notes, and deep-dives from the LifeWell project.',
            copyright: `Copyright © ${new Date().getFullYear()} the LifeWell team. CC BY 4.0.`,
          },
          editUrl: `${GITHUB_REPO}/edit/main/`,
          onInlineTags: 'warn',
          // One author, the team, written inline in each post: no authors.yml, so no author pages (SA-P32).
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: ['./src/css/custom.css', './src/css/reading.css', ...(LOCALES_WITH_A_FACE.includes(LOCALE) ? [`./src/css/faces/${LOCALE}.css`] : [])],
        },
        sitemap: {
          // Every URL carries a truthful lastmod and nothing else: search engines ignore changefreq and priority.
          lastmod: 'date',
          changefreq: null,
          priority: null,
          // Only `/search` itself, spelled per locale: `**/search/**` also dropped the `/features/search/` guide from all
          // ten sitemaps. `/blog/archive/` is a public page with its own canonical, so it is listed like any other.
          ignorePatterns: ['**/tags/**', '**/blog/tags/**', '**/blog/authors/**', '/search/**', ...LOCALES.map((locale) => `/${locale}/search/**`)],
          filename: 'sitemap.xml',
          // A page git cannot date (the blog list, a category index, /sitemap, /feed) takes the newest date it lists.
          createSitemapItems: async ({defaultCreateSitemapItems, ...params}) =>
            withLastmod((await defaultCreateSitemapItems(params)).map((item) => {
              const path = withoutLocale(new URL(item.url).pathname);
              // New source pages do not have a git date until the first commit.
              return path === '/about-developer' || path === '/ecosystem' || path.startsWith('/ecosystem/')
                ? {...item, lastmod: item.lastmod ?? (ROSTER_PAGES_OF_DECEMBER.has(path) ? '2026-12-19' : '2026-11-25')}
                : item;
            }), BLOG_PATH),
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // A browser and a share preview keep a picture by its name, so a new picture gets a new one. The names from before
    // (logo.svg, social-card.png, apple-touch-icon.png, favicon.ico) stay in static/img and hold the new pictures: pages
    // that were shared or indexed still ask for them, and GitHub Pages sends no picture on to another address.
    image: 'img/social-card-robin.png',
    metadata: [
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'og:type', content: 'website'},
    ],
    colorMode: {
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false,
      },
    },
    navbar: {
      title: 'LifeWell Docs',
      logo: {
        alt: 'LifeWell logo',
        src: 'img/logo-robin.svg',
        srcDark: 'img/logo-robin-dark.svg',
        // The navbar draws it 2rem high; stated so the image box is reserved before the file arrives.
        width: 40,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {to: '/about/the-developer', label: 'About', position: 'left'},
        {
          type: 'dropdown',
          label: 'Get LifeWell',
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({label: platform.name, href: platform.href})),
            {label: 'All apps', to: '/apps'},
          ],
        },
        {
          href: GITHUB_REPO,
          label: 'GitHub',
          position: 'right',
        },
        // The globe, last of these so that it stands beside the appearance button (src/components/LanguageSwitch).
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      logo: {
        alt: 'LifeWell logo',
        src: 'img/logo-robin-footer.svg',
        width: 60,
        height: 48,
      },
      links: [
        {
          title: 'Get LifeWell',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({label: platform.name, href: platform.href})),
            {label: 'All apps', to: '/apps'},
          ],
        },
        {
          title: 'Documentation',
          items: [
            {label: 'Get started', to: '/intro'},
            {label: 'The seven areas', to: '/domains/overview'},
            {label: 'People', to: '/domains/people'},
            {label: 'Export your record', to: '/your-data/export'},
            {label: 'Privacy and security', to: '/concepts/privacy-and-security'},
          ],
        },
        {
          title: 'Project',
          items: [
            {label: 'About this site', to: '/about/the-developer'},
            {label: 'Products from Zaions', to: '/ecosystem'},
            {label: 'About the developer', to: '/about-developer'},
            /* The portfolio page for LifeWell, do-follow, on every page in every locale. */
            {label: 'The LifeWell project page', href: 'https://aoneahsan.com/projects/com.aoneahsan.lifewell'},
            {label: 'Changelog', to: '/about/changelog'},
            {label: 'GitHub', href: GITHUB_REPO},
          ],
        },
        {
          title: 'The LifeWell team',
          items: [
            {label: 'Who builds LifeWell', to: '/about/the-developer'},
            {label: 'Contact the team', href: `${APP_URL}/contact`},
            {label: 'Tours and the walkthrough', to: '/getting-started/tours-and-walkthrough'},
          ],
        },
        {
          title: 'Find everything',
          items: [
            {label: 'Sitemap', to: '/sitemap'},
            {label: 'Feed', to: '/feed'},
            {label: 'Blog archive', to: '/blog/archive'},
          ],
        },
      ],
      copyright: '© {year} LifeWell · LifeWell — developed with love by the <a href="https://zaions.com" target="_blank" rel="noopener">Zaions team</a>. Documentation licensed CC BY 4.0.',
    },
    prism: {
      theme: lightCodeTheme,
      darkTheme: darkCodeTheme,
      additionalLanguages: ['bash', 'json', 'tsx', 'typescript', 'yaml', 'diff'],
    },
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
