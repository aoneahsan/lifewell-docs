# LifeWell — Documentation

Public documentation for **LifeWell**, which keeps the people and moments of your life in one place. Web and
Android. Built by [Ahsan Mahmood](https://aoneahsan.com).

> **These pages describe LifeWell 3.32.0.** What each version brought is on
> [the changelog](https://docs.lifewellapp.com/about/changelog/).

- **Live site**: <https://docs.lifewellapp.com>
- **App**: <https://lifewellapp.com>
- **Developer**: Ahsan Mahmood — [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) · [aoneahsan.com](https://aoneahsan.com) · [LinkedIn](https://linkedin.com/in/aoneahsan)

This repository contains **only the documentation source** (Docusaurus markdown and assets). The LifeWell
application source is a separate private repository.

## What is documented here

The guides are structured the way the product is — seven areas around **You**:

- **Get started** — install on the web or Android, the six-step first run, a short tour.
- **The seven areas** — people, memories, everyday, sharing, health, mind and life stages. Six carry a switch
  that turns the area off without deleting anything; sharing does not.
- **Features** — calendar and appointments, reminders, search, community and chats, professionals, blood
  donation, referrals, the shopping list, maps, tools.
- **Plans** — Free, Pro and Family, how the free tier is drawn, and the two ways to pay.
- **Your data** — export everything, delete everything or one area, and where the record actually lives.
- **How it works** — architecture, the data model, privacy and security, offline and sync, appearance,
  language and units.
- **Platforms** — web, Android, iOS (removed 2026-07-16) and the browser extension (never published).
- **Developers** — the API, access keys, webhooks, calendar feeds, the MCP server and two-step sign-in.
- **Comparisons** — dated pages on how LifeWell sits beside other apps, each with its sources.
- **White-label and licensing** — what a licence delivers, setup, updates and how to check one.
- **The admin panel** — eleven screens, three roles, and the two controls that do less than they look like.
- **Reference** — the export file format field by field, the frozen public addresses, every third-party
  service.
- **FAQ**, **About** and the **blog**.

Every page is written against the application's own source rather than from memory. The site is in ten languages:
English is the source, and the translations are in `i18n/`.

**Where something is not built, the page says not built** — not *coming soon*. The things that are not built are
listed in one place on [the changelog](https://docs.lifewellapp.com/about/changelog/#not-built-yet).

## More from Zaions

LifeWell keeps your people and moments together. The [other Zaions products](https://docs.lifewellapp.com/ecosystem/)
each have their own job, from a call you want to find again to a route whose chosen stops need to stay put. The
directory has grid, list and table views, with a page for each product. Read [why Ahsan Mahmood built
LifeWell](https://docs.lifewellapp.com/about-developer/) and where the work has reached so far.

LifeWell — developed with love by the [Zaions team](https://zaions.com).

## Built with

- [Docusaurus 3](https://docusaurus.io) — static-site generator, docs served from the **site root**.
- Local search via `@easyops-cn/docusaurus-search-local`.
- Custom CSS in `src/css/custom.css`, light and dark. How words are set (line heights by script, titles and tables on a phone): `src/css/reading.css`.
- Yarn 4 with the `node-modules` linker.
- Published by hand to **GitHub Pages** (custom domain) from the `gh-pages` branch. A push to `main` publishes nothing.

## Build and check

```bash
yarn install
yarn gates      # typecheck, lint, then the site in ten languages
yarn build:en   # the English pages alone
yarn serve
```

`onBrokenLinks` is set to `throw`, so **the build is the link checker** — a broken internal link fails it
rather than shipping. There is no dev-server step in this project's workflow; inspect the real build with
`yarn serve`.

## Deploy

Build, look at the build in a browser, then push the contents of `build/` to the `gh-pages` branch. GitHub Pages serves it at
`docs.lifewellapp.com` (`static/CNAME`). There is no workflow: GitHub Actions is off in this repository.

## License

- **Documentation content**: [CC-BY-4.0](LICENSE) — share, adapt, attribute.
- **Code samples in docs** (TypeScript / JSON / shell snippets embedded in markdown): MIT.
- **"LifeWell" trademark and logo**: not licensed; they remain the property of Ahsan Mahmood.

## Contributing

Improvements are welcome — typo fixes, clarifications, corrections. The guide is at
[About → Contributing](https://docs.lifewellapp.com/about/contributing/). Open a PR or an issue.

The one rule: **a page may only describe what the product actually does.**

**Note**: this repository is documentation only. A request about the LifeWell app goes to
[the contact page](https://lifewellapp.com/contact) or [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com), not as an
issue here.

## Acknowledgements

LifeWell stands on a lot of open-source work — React, Docusaurus, Supabase, Capacitor, React Aria, Tailwind
CSS, D3.js, Zustand, TanStack Router, Tiptap, and many more. Thanks to those communities.

---

**Maintainer**: Ahsan Mahmood · [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)
**Last updated**: 2026-12-26
