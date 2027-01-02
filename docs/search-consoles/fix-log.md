# Search-console fix log — lifewell-docs

Fixed path in every repo (`aoneahsan-cccs-search-issue-remediation`). Newest first. Not published: excluded in
`docusaurus.config.ts` and skipped by `plugins/i18n-gate.ts`. The audit session retests with the commands under
**Retest**.

## aoneahsan/lifewell-docs#1, closed · 2027-01-02

Status: **live-verified 2027-01-02, google-pending**. Site `e1c8c12c2`, published as `6acfe65bd`. The docs moved to
`docs.lifewellapp.com` and the app to `lifewellapp.com` since the issue was filed, so both old hosts were asked as well.

| Box | Live proof |
|---|---|
| Body 1: the 25 old paths | each ends, over the old host's 301 and its redirect page, on a page that answers 200, names itself as canonical and stands in the sitemap |
| Comment of 2026-11-27: nine addresses | five pages the same way; `/feed.xml`, `/blog/atom.xml`, `/blog/rss.xml` and `/sitemap.xml` answer 200 as XML |
| Body 2: every page of both sitemaps | docs 1,350 and app 1,640: 200 without a redirect, one canonical that names the page itself, no `noindex`, one `h1`, one description, all ten languages and `x-default`, a date. No title and no description twice on a site |
| The move | 1,350 and 1,640 addresses asked for at the old hosts: one 301 or 308 each, to the same path |

Not claimed: that Google indexes them. The counts in the issue belong to the old hosts.

### Retest

```bash
curl -sIL https://lifewell-docs.aoneahsan.com/docs/tools/interval-timer | grep -iE '^(HTTP|location)'
curl -s https://docs.lifewellapp.com/sitemap.xml | grep -o '<loc>' | wc -l
curl -s https://docs.lifewellapp.com/features/maps/ | grep -oE '<link[^>]*canonical[^>]*>'
```

## Comparison guides: rival prices read again · 2026-12-20

Status: **live 2026-12-20**. No contract covers the price tables; `yarn typecheck` passes.

| Guide | What was wrong | Root fix | Live proof |
|---|---|---|---|
| `/compare/dex` | Team at $40 a month, billed monthly | $39 a seat billed annually, $49 monthly; Premium and Professional now give all three billing periods. English guide and nine translated copies | live 2026-12-20 |
| `/compare/remento` | $99 with no sale | $84 holiday sale, usual $99, in ten copies | live 2026-12-20 |
| `/compare/one-medical` | $199 a year | $99 a year with Amazon Prime, or $27 for 3 months, in ten copies | live 2026-12-20 |
| 30 of 32 guides | "Checked 2026-11-26" in the description, the text and `last_update` | 2026-12-20 in ten copies each | live 2026-12-20 |
| `/compare/findmypast`, `/compare/mychart`, the index | their pages refused the reader (403) | unchanged; they keep 2026-11-26 | — |

## aoneahsan/lifewell-docs#1 boxes 2 and 3, and projects-finalization-record#2 (A, B) · 2026-12-19

Status: **live-verified 2026-12-19**. `yarn seo:contract` reported 2,660 problems on the published
`gh-pages` build of 2026-12-02 and passes in all ten locales on this one. Planted defects it caught: the home made `hidden`
(14 problems), the plans link removed (1), the project-page link removed from `/intro/` (1).

| Box | SA | Evidence | Root fix | Contract | Live proof |
|---|---|---|---|---|---|
| (A) Docs home is thin | P34 | a hero and three cards | `src/pages/index.tsx`: introduction, Start here, Popular guides, six questions with FAQPage, dated line | en home ≥ 500 words, 4–6 questions all visible, `<time>` | live 2026-12-19 |
| (B) Links to the app, plans and project page | P22 | no body links | `src/pages/index.tsx`; project page in the footer (`docusaurus.config.ts`) | home links; project page visible on every page | live 2026-12-19 |
| (B) More from Zaions lines unique to this host | P22 | each host owes its own wording; 0 of 22 lines match another host's | `src/content/ecosystem/**`, roster re-vendored without local source paths | band visible on every page except `/ecosystem/`; no private path in client JS | live 2026-12-19 |
| SoftwareApplication with real offers | P30 | missing | `src/theme/Layout/index.tsx`, `src/data/plan-offers.json` | Person, Zaions and priced offers on every page | live 2026-12-19 |
| Body 3: `/features/maps/`, `/developers/calendar-feeds/` not indexed | P22 | linked from the sidebar, hardly from the text | a described link to each from two related guides (`domains/memories`, `domains/everyday`, `features/calendar-and-appointments`), ten locales | `onBrokenLinks: 'throw'` | live 2026-12-19 |
| (found on the way) `/features/search/` and `/blog/archive/` missing from all ten sitemaps | — | `**/search/**` matched the guide as well as `/search` | `docusaurus.config.ts` `ignorePatterns` | canonicals equal sitemap URLs | live 2026-12-19 |
| Body 2: `/blog/rss.xml` without a canonical | P33 | RSS is XML, and GitHub Pages sends no custom headers | none possible or needed: a feed is not a ranking page | — | — |

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| Indexing of the two guides, Validate fix | Google's decision, console work | daily audit | request indexing after the deploy |

## aoneahsan/lifewell-docs#1 — indexing + AEO fix list · 2026-11-27 · commit `307cab5` (gh-pages `7e10eafb`)

Status: live-verified, google-pending. Built in all 10 locales with zero warnings; `yarn seo:contract` passes in all
10 and failed on planted defects (a second description, a noindex, a deleted redirect page). Rendered at 1440 and 390,
`/sitemap` topic chips present in en and fr. Published to `gh-pages` 2026-11-27; IndexNow 200.

Live proof, 2026-11-27: every old URL in the table → 301 to its slashed form, whose page carries
`http-equiv="refresh" content="0; url=<new home>/"` (for example `/docs/tools/interval-timer/` → `/features/tools/`);
`/compare` → 301 `/compare/` → 200; `sitemap.xml` has 0 unslashed page URLs.

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract | Live proof |
|---|---|---|---|---|---|
| Body 1: 25 old docs URLs 404 | P31 | 2.x `/docs/**` paths Google still requests; `curl` gave 404 for each on 2026-11-27 | `plugins/seo-redirects.ts` `LEGACY_DOC_REDIRECTS` (+ `/docs/health/vitals`, a 26th from the comment list), wired in `docusaurus.config.ts` | `yarn seo:contract` fails if any `from` page or its target is missing | see Retest |
| Body 1: `/compare/` 404 | P26 | `trailingSlash: false` wrote `compare.html`; GitHub Pages 404s the slashed form | `docusaurus.config.ts` `trailingSlash: true`; every page is `<route>/index.html`, so `/x` 301s to `/x/` | contract fails on any `x.html` page, unslashed canonical or unslashed sitemap URL | see Retest |
| Comment 3: `/tags/health` not indexed | P32 | ~43 generated topic pages × 10 locales repeated the sidebar | topics moved from `tags:` to `topics:` front matter, `tags.yml` → `topics.yml` (`plugins/topics.ts` feeds `/sitemap` chips); `/tags/*` and `/blog/tags/*` 301 to the matching page (`topicRedirects`) | contract checks every topic redirect | see Retest |
| (found on the way) `/blog/authors`, `/blog/authors/ahsan` had no meta description | P29/P32 | the author page listed one author, the team, beside `/blog` | team author written inline in each post (all 10 locales), `authors.yml` removed, `onInlineAuthors: 'ignore'`; both URLs 301 to `/blog` | contract: one description per page | see Retest |
| Comment 1: feeds / llms.txt / sitemap in "crawled, not indexed" | P33 | `feed.xml`, `blog/atom.xml`, `sitemap.xml` are machine files | none needed: feeds are not meant to be indexed. There are no `.md` mirrors on this host, and GitHub Pages cannot send headers anyway | — | — |
| Comment 2: `/blog/rss.xml` "duplicate without canonical" | P33 | RSS is XML and cannot carry a canonical; `/feed.xml` is a copy of it with its own self link (`plugins/site-pages.ts` `rootFeed`) | none needed: Google reports feeds this way and they are not ranking pages | — | — |
| Comment 3: `/features/maps`, `/developers/calendar-feeds` not indexed | — | both 200 with their own title, description and text; both linked from the sidebar on every page and from `/sitemap` | no code change. Ranking depends on authority, and the daily audit requests indexing | — | `curl -s -o /dev/null -w '%{http_code}' https://lifewell-docs.aoneahsan.com/features/maps/` → 200 |
| Body 2: generic "not indexed" advice | P32 | — | boilerplate removed as above. Owner decision 2026-11-27: no public page is noindexed | — | — |

Overruled by owner law: the issue's "cut or noindex boilerplate" → public pages are never noindexed. The
boilerplate topic and author pages were removed and redirected instead.

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| Google re-crawl and Validate fix | console work | daily audit | request indexing for the redirected URLs; Validate fix |

### Retest

```bash
H=https://lifewell-docs.aoneahsan.com
for p in /docs/tools/interval-timer /docs/health/sleep /docs/health/vitals /docs/category/get-started /compare /tags/health /blog/authors/ahsan; do
  printf '%s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "$H$p")"
done   # expect 301 to the slashed form, then a page whose meta refresh points at the new home
curl -s "$H/compare/" -o /dev/null -w '%{http_code}\n'   # 200
curl -s "$H/domains/health/" | grep -o '<link rel=canonical[^>]*>'   # one, slashed
curl -s "$H/sitemap.xml" | grep -c '<loc>[^<]*[^/]</loc>'   # 0 unslashed page URLs (feeds excepted)
```

### 2026-12-21 · seo-submit · docs

- IndexNow: 1320 addresses, 200
- Google sitemap: sc-domain:lifewell-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-22 · seo-submit · docs

- IndexNow: 1340 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: 20 new or changed addresses in groups of 100, 200
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: 60 new or changed addresses in groups of 100, 200
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-26 · seo-submit · docs

- IndexNow: 1340 new or changed addresses in groups of 100, 200
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2027-01-01 · seo-submit · docs

- IndexNow: 1026 new or changed addresses in groups of 100, 200
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2027-01-02 · seo-submit · docs

- IndexNow: 236 new or changed addresses in groups of 100, 200
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)
