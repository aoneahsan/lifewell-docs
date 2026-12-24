# LifeWell Docs — AGENTS.md

<!-- fleet:node-26-14-0 v1 --> Node 26.14.0 (.nvmrc), packages latest — 2026-12-02

**Mirror of `CLAUDE.md`** — byte-identical except this header.

| Last optimized | 2026-11-27 |
| Next routine optimization eligible | 2026-12-27 |
| Guide bytes | 8777 B |
| Covered subtree | LifeWell docs repository |
| Method | Kept docs routing and release boundaries; refreshed the 30-day measurement. |
| Context tracker | `/home/ahsan/Documents/01-code/docs/tracking/project-context-budget-tracker.json` |
|---|---|

**Last Updated:** 2026-12-02. These public pages describe the LifeWell
3.31.0 web rebuild. For current product work, run `cd ../lifewell && yarn status`
and read `../STATUS.md`. The sitemap submission remains an owner task;
the docs build alone does not complete it.

Public documentation site for **LifeWell** — *it keeps the people and moments of your life in one place, with
everything else around them to help your life go well* (people first, OD-113, 2026-10-22; never "a health &
wellness app", OD-25). Built with **Docusaurus 3**. This repo is **documentation source only** and is itself **public**
(CC-BY-4.0 content; no secrets, no private tooling names, ever).

- Live docs: https://lifewell-docs.aoneahsan.com · App: https://lifewell.aoneahsan.com (`com.aoneahsan.lifewell`)
- Repo: https://github.com/aoneahsan/lifewell-docs (`main`, remote `o`)
- License: content **CC-BY-4.0**; embedded snippets MIT; "LifeWell" name/logo reserved.

## 🔴 Four things that will break if you do not know them

1. 🔴 **THE DOCS ARE SERVED FROM THE SITE ROOT — `routeBasePath: '/'`, and it is load-bearing.** The app
   links to `https://lifewell-docs.aoneahsan.com/reference/export-format` from its export screen
   (`../lifewell/src/features/export/components/states.tsx`). That link **already ships**, so with the
   default `docs` base the page would sit at `/docs/reference/export-format` and the shipped link would 404
   in production. Never restore the `docs` prefix. Every old `/docs/**` address is redirected by
   `@docusaurus/plugin-client-redirects`.
2. 🔴 **THIS REPO IS PUBLIC AND THE OWNER'S PRIVATE VAULT TOOLING MUST NEVER BE NAMED IN IT** — not the
   product name, not its host, not a token prefix, in prose, config, front matter, a comment or a file name.
   16 files carried it before the rewrite. Say "the secure vault", or drop the sentence.
   🔴 **The gate is `grep -ril <the vault product's name> .` and `… build/`, both → 0 — and THIS FILE MUST NOT
   SPELL THAT NAME**, or the gate matches its own instructions and can never reach 0. The name is in
   the vault's own rule file under `~/.claude/rules/` (`ls ~/.claude/rules | grep -i vault -e api` finds it);
   read it there, never write it here. That is the same trap as an archive that quotes the line a gate
   looks for.
3. 🔴 **`docs/MANUAL-TASKS.md` is EXCLUDED from the build** via the docs plugin's `exclude` array — which
   **replaces** the plugin defaults, so they are restated there. Verify in `build/`, never in the config:
   `ls build/ | grep -i manual` → nothing. `docs/features/sharing.md` sits in the same array for a different
   reason: it is a redirect now, and **a client redirect whose `from` is still a real route is silently
   ignored**, so the page has to stop being one. Verify the redirect in `build/`, never in the config:
   `build/features/sharing/index.html` must be a meta refresh to `/domains/sharing`.
4. 🔴 **A page may only describe what the product actually does.** The v2 site described a removed platform,
   an unshipped extension, the wrong database and an inverted analytics stack — every one written in good
   faith, then left behind by the product. Not built → the page says **not built**, never *coming soon*.
   Built but not switched on → say which. A limitation goes next to the claim it limits, in the same
   paragraph.

## What this is

- Docusaurus static site: `docs/` (45 pages) + `blog/` + a custom `src/pages/index.tsx` landing. Brand
  palette emerald `#10B981` → cyan `#06B6D4`, light + dark.
- Structure mirrors the product: **seven areas around You** (`domains/`), then `features/`, `plans`,
  `your-data/`, `concepts/`, `platforms/`, `admin`, `reference/`, `faq`, `about/`.
- **`onBrokenLinks: 'throw'`** and `onBrokenMarkdownLinks: 'throw'` — **the build is the link checker.**
- Local search via `@easyops-cn/docusaurus-search-local` (`docsRouteBasePath: '/'` — it must match).
- SEO/AEO shipped: JSON-LD `@graph` (WebSite + Organization — no Person since 2026-10-22, team voice) in `docusaurus.config.ts` headTags,
  `static/robots.txt`, `static/llms.txt` (rewritten for v3), an IndexNow key file + `indexnow:ping` script,
  `sitemap.xml`, OG/Twitter meta.
- **Deployment: GitHub Pages from the `gh-pages` branch** (legacy source, custom domain; GitHub Actions are off
  fleet-wide, so a push to `main` deploys nothing). Publish by hand: commit first ("Last updated" and the sitemap's
  dates come from git), then `yarn build`, then a worktree of `o/gh-pages`
  in the workspace `temp/`, replace its files with `build/` (keep `CNAME`, `.nojekyll`), commit, push
  `HEAD:gh-pages`, remove the worktree (`docusaurus deploy` needs a remote named `origin`, which the fleet forbids). 🔴 **No Firebase project, ever** — no `firebase.json`, no `.firebaserc`, no
  deploy script. Read the push output; the repo's ruleset may print `Bypassed rule violations` for the
  owner's direct push — quote it, never call it a clean push.

## Commands

```bash
yarn install --immutable
yarn typecheck:clean # strict TypeScript 7 without incremental cache
yarn lint            # Biome, warnings fail
yarn build           # ten-locale Docusaurus build and SEO contract
yarn serve          # inspect the real build; never `yarn start`
```

## Do / Don't (project-specific)

- Never run `yarn start` or any dev/preview server; one-shot `yarn gates` runs typecheck, lint and build.
- No automated tests (a docs site).
- **The voice is the app's, and it is binding** — second person · **no contractions** · **zero exclamation
  marks** · en-GB · sentence case headings · em dash welcome. It was measured from the 61 approved click-dummy
  pages, not invented: `../lifewell/docs/story/story-bible.md` §4 and `voice-fingerprint.md`. Never *empower*,
  *journey*, *seamless*, *unlock*, *effortless*, and never *streak*, *score*, *badge* or *rank* as something
  the product offers.
- Every page carries `title` + `description` front matter, or it is invisible to search.
- Facts come from the app's own source, never from memory: the export tables from
  `../lifewell/src/features/export/tables.ts`, plan limits from `../lifewell/src/config/plans.ts`, the Android
  floor from `../lifewell/android/variables.gradle`, the admin surface from
  `../lifewell/docs/admin/ADMIN-SURFACE.md`, the frozen addresses from `../02-FROZEN-CONTRACTS.md`.
- Keep every health claim source-cited (CDC, WHO, Mayo, ACOG, AAP, NHLBI…); never a fabricated statistic.
- App identifiers and store URLs are tracked in the main `lifewell` project, never here.
- Gitignore last verified 2026-09-08 — PUBLIC repo: no `.env`, no keys, ever.

## Fleet rules — pointers, never copies

Every rule below is loaded from `~/.claude/rules/` and is not restated here: docs-site standard + the direct
push (`docs-sites.md`) · package hierarchy nvm → npm (global) → yarn (local), upgrades via
`npm-check-updates` (`package-management.md`) · gitignore (`project-config.md`) · sub-agents —
`aoneahsan-ccca-*` only, `EXCLUSIVE SCOPE` (`subagent-orchestration.md`) · model floor Fable 5 / Opus 5 or
newer (`01-authorizations.md`) · the storytelling gates for any new prose (`storytelling-content.md`; the
Bible lives in `../lifewell/docs/story/`) · task speed over docs (`00-house-rules.md`).

## Fleet maintenance checkpoint

Pass 2 completed 2026-10-21 on Yarn 4.18.1, Docusaurus 3.10.2 and React 19.3.1. Direct Docusaurus search
peers are declared, Pages uses the current official action majors with Node 24, and immutable install,
typecheck, production build and exact-output desktop/mobile browser checks passed. The `main` push is the
only deployment in this pass. Do not repeat this fleet maintenance before 2026-11-20 unless a documented
exception applies.

## Stop-work Git gate

<!-- RULE:stop-work-git-gate v2026-10-20 -->

Before stopping, commit every legitimate change and work-progress checkpoint in this repository and each independent nested repository, fetch and merge the designated upstream, push the documented working branch, then verify an empty worktree and `0 0` ahead/behind. Never stash, discard, reset, rebase, or force-push. If synchronization is blocked, report the exact repository, branch, blocker, and next action instead of calling the work complete. The full workflow remains authoritative in `~/.claude/rules/git-workflow.md`.

## Owner-typed exceptions

| Date | His words (verbatim) | Thing | Exception |
| --- | --- | --- | --- |
| 2026-12-21 | "DEPLOY EACH AS YOU FINISH IT AS BEST AS POSSIBLE, I APPROVE" | The long home pages (site and docs home, 3,000+ words) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, `seo-aeo-fix/home-content-brief.md`) | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these home pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
