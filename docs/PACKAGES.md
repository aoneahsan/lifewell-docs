# Packages — LifeWell docs

**Last Updated:** 2027-01-01 — Node 26.15.1, `@mdx-js/react` 3.2.0, and six fixed versions for packages of the build (below). Typecheck, lint, the English and the Arabic build and a look at both passed on them. Prior 2026-12-22.

Node 26.15.1 (`.nvmrc`, `engines.node >=26.15.1`), Yarn 4.19.0 (`packageManager`), `npmMinimalAgeGate: 0`.
Direct packages match the latest stable registry versions; compatible transitive versions were refreshed with
`yarn up -R '*'`. This file is excluded from the published site
(`docusaurus.config.ts` → docs `exclude`).

| Package | Range | Kind | Purpose |
|---|---|---|---|
| `@docusaurus/core`, `faster`, `plugin-client-redirects`, `plugin-content-docs`, `preset-classic`, `theme-common`, `theme-mermaid` | 3.10.2 | runtime | The site generator, Rspack build, redirects, docs, theme and Mermaid diagrams |
| `@easyops-cn/docusaurus-search-local` | ^0.55.3 | runtime | Offline search, no third-party service |
| `@mdx-js/react` | ^3.2.0 | runtime | MDX rendering |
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

## Fixed versions for packages of the build

Docusaurus 3.10.2 asks for older versions of these; the newer ones build the site unchanged. They stand under
`resolutions` in `package.json`, each only under the package that asks for it. Take one out when its parent asks for the
newer version itself.

| Package | Version here | Asked for by |
|---|---|---|
| `tinypool` | ^2.2.0 | `@docusaurus/core` (^1.0.2) |
| `serialize-javascript` | ^7.1.3 | `copy-webpack-plugin`, `css-minimizer-webpack-plugin` (6.x) |
| `uuid` | ^11.1.1 | `sockjs` (8.x) |
| `websocket-driver` | ^0.8.3 | `sockjs` (^0.7.4) |
| `rtlcss` | ~4.5.0 | the right-to-left style sheets: with a newer one Arabic and Urdu pages lose their mirroring |

## Remaining upstream advisories

`yarn npm audit --all --recursive` found 19 entries on 2027-01-01 (5 high, 14 moderate), down from 62 the same day. All of
them belong to tools that run while the site is built; what is published is static.

| Affected package | Version here | Comes with | Look again |
|---|---:|---|---|
| `html-minifier-terser` | 6.1.0, 7.2.0 | `html-webpack-plugin` and Docusaurus' own minifier | a Docusaurus release on 8.x |
| `css-what`, `domutils`, `parse5`, `whatwg-encoding` | 6.2.2, 2.8.0 and 3.2.2, 7.3.0, 3.1.1 | `cheerio` 1.2.0, which reads the built pages in our link check | a `cheerio` release on the newer parsers |

`yarn install --immutable` succeeds with `YN0086` warnings from Docusaurus and Algolia transitive peer
declarations. The site's direct peers are satisfied; these warnings are recorded, not suppressed. Recheck after
the next Docusaurus or parent-package release. A successful build does not close an audit advisory.

## Workarounds

- `build` runs with `NODE_OPTIONS=--no-experimental-webstorage`: Docusaurus' SSG touches Node 26's disabled
  `localStorage` and prints an ExperimentalWarning. Upstream has no option; re-check on each Docusaurus minor and
  remove the flag when a build without it prints nothing.

## History

- 2027-01-01 — Node 26.15.1 and `@mdx-js/react` 3.2.0; fixed versions for `tinypool`, `serialize-javascript`, `uuid`, `websocket-driver` and `rtlcss`; `ws`, `tar`, `js-yaml` and `node-gyp` to their newest.
- 2026-11-26 — Declared Cheerio directly for the rendered-anchor SEO gate and Biome for a repo-wide source lint gate.
- 2026-11-25 — Added React Aria Components 1.22.1 for the ecosystem controls and refreshed caniuse-lite data to keep the production build free of Browserslist age warnings.
- 2026-11-16 — Node 26.13.1 LTS pass: `.nvmrc` created at 26.13.1, `engines.node` `>=20.0` → `>=26.13.1`. Every
  package was already on its latest stable (`npm-check-updates` reported nothing to move).
