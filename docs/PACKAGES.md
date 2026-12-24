# Packages — LifeWell docs

**Last Updated:** 2026-12-22 — `react-aria-components` 1.23.0, `@types/react` 19.3.4, Biome 2.6.11 and TypeScript 7.1.2. Typecheck, lint and the ten-locale build passed on them. Prior 2026-12-02.

Node 26.14.0 (`.nvmrc`, `engines.node >=26.14.0`), Yarn 4.19.0 (`packageManager`), `npmMinimalAgeGate: 0`.
Direct packages match the latest stable registry versions; compatible transitive versions were refreshed with
`yarn up -R '*'`. This file is excluded from the published site
(`docusaurus.config.ts` → docs `exclude`).

| Package | Range | Kind | Purpose |
|---|---|---|---|
| `@docusaurus/core`, `faster`, `plugin-client-redirects`, `plugin-content-docs`, `preset-classic`, `theme-common`, `theme-mermaid` | 3.10.2 | runtime | The site generator, Rspack build, redirects, docs, theme and Mermaid diagrams |
| `@easyops-cn/docusaurus-search-local` | ^0.55.3 | runtime | Offline search, no third-party service |
| `@mdx-js/react` | ^3.1.1 | runtime | MDX rendering |
| `clsx` | ^2.1.1 | runtime | Class names in the custom components |
| `prism-react-renderer` | ^2.4.1 | runtime | Code highlighting |
| `react` / `react-dom` | ^19.3.1 | runtime | The UI runtime |
| `react-aria-components` | ^1.23.0 | runtime | Accessible carousel controls and the ecosystem directory view switcher |
| `@docusaurus/module-type-aliases`, `types` | 3.10.2 | dev | Types for `yarn typecheck` |
| `@types/react` | ^19.3.4 | dev | React types |
| `@biomejs/biome` | ^2.6.11 | dev | Lint TypeScript, React and CSS source with `yarn lint` |
| `cheerio` | ^1.2.0 | dev | Parse rendered HTML anchors in the post-build link-policy gate |
| `typescript` | ~7.1.2 | dev | Strict `yarn typecheck:clean`. The site runs no `typescript-eslint` and no Capacitor CLI, the two tools that hold the rest of the fleet on 6.0 |

`yarn gates` runs clean TypeScript, Biome lint and the ten-locale build with its i18n and SEO contract gates.
`@docusaurus/plugin-ideal-image` was removed: no source or docs page imported its `IdealImage` component or an
image module, and its transitive Sharp/prebuild-install packages carried advisories. Ordinary static image paths
remain supported by Docusaurus.

## Remaining upstream advisories

The recursive moderate-or-higher Yarn audit found 28 advisory entries on 2026-12-02 (3 critical, 21 high,
4 moderate), down from 135 before the compatible refresh and unused-plugin removal. These packages belong to the
site generator and development toolchain; the deployed output is static. Their parent constraints prevent a
supported transitive major override:

| Affected package | Locked version | Parent constraint | Latest registry release | Recheck trigger |
|---|---:|---|---:|---|
| `tinypool` | 1.1.1 | `@docusaurus/core@3.10.2` requires `^1.0.2` | 2.2.0 | Docusaurus adopts 2.x |
| `websocket-driver` | 0.7.5 | `sockjs@0.3.24` requires `^0.7.4` | 0.8.3 | `sockjs` adopts 0.8.x or Docusaurus replaces its dev-server chain |
| `tar` | 7.5.24 | `node-gyp@13.1.0` requires `^7.5.7` | 8.0.5 | `node-gyp` adopts 8.x |
| `serialize-javascript` | 6.0.2 | `copy-webpack-plugin@11.0.0` and `css-minimizer-webpack-plugin@5.0.1` require 6.x | 7.1.4 | Docusaurus adopts newer webpack plugins |
| `uuid` | 8.3.2 | `sockjs@0.3.24` requires 8.x | 14.0.3 | `sockjs` adopts a safe major |
| `whatwg-encoding` | 3.1.1 | `encoding-sniffer@0.2.1` requires 3.x | 3.1.1 | Parent adopts `encoding-sniffer@1.x` |

`yarn install --immutable` succeeds with `YN0086` warnings from Docusaurus and Algolia transitive peer
declarations. The site's direct peers are satisfied; these warnings are recorded, not suppressed. Recheck after
the next Docusaurus or parent-package release. A successful build does not close an audit advisory.

## Workarounds

- `build` runs with `NODE_OPTIONS=--no-experimental-webstorage`: Docusaurus' SSG touches Node 26's disabled
  `localStorage` and prints an ExperimentalWarning. Upstream has no option; re-check on each Docusaurus minor and
  remove the flag when a build without it prints nothing.

## History

- 2026-11-26 — Declared Cheerio directly for the rendered-anchor SEO gate and Biome for a repo-wide source lint gate.
- 2026-11-25 — Added React Aria Components 1.22.1 for the ecosystem controls and refreshed caniuse-lite data to keep the production build free of Browserslist age warnings.
- 2026-11-16 — Node 26.13.1 LTS pass: `.nvmrc` created at 26.13.1, `engines.node` `>=20.0` → `>=26.13.1`. Every
  package was already on its latest stable (`npm-check-updates` reported nothing to move).
