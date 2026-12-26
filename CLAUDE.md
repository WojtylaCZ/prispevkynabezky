# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Node 24 is required (`nvm use`).

```bash
yarn start        # Dev server (opens in Brave browser)
yarn build        # Production build (post-build pre-renders pages, see Deployment)
yarn test         # Run tests (incl. a check that every QR code matches the account in data-new.ts)
yarn lint         # TypeScript + ESLint

yarn qr:generate  # Regenerate QR code PNGs from data-new.ts
```

## Architecture

This is a React 19 + TypeScript site built with Vite (`vite.config.mts`) for [PrispevkyNaBezky.cz](https://prispevkynabezky.cz) — a Czech directory of cross-country ski trail operators with bank account/QR payment info so visitors can donate to trail maintenance.

**Routing:** `/:locale?` and `/:locale?/oblast/:trailparkSlug` both render `<Main>`, the list of all localities. The address of a locality has its own title and description, and opens the list at its card. Regions are plain anchors (`/#krkonose`). Locale is detected from the URL path (`cs` or `en`). Invalid locales/slugs redirect to `/`.

**Data flow:**
- `src/assets/data/data-new.ts` is the data source — an array of `District` objects, each containing `Trailpark[]`
- `Trailpark` type is defined in `src/app/trailpark.tsx` and includes: id, name, slug, bankAccountNumber, variableSymbol, transparentBankAccountUrl, url, facebookPageUrl, operator, checkedAt, qrImage
- QR PNG images live in `src/assets/data/qr-codes-new/` and are named `Id{id}_{accountNumber}_{bankCode}.png`

**Styles:** Everything is in `src/index.css`, without a UI library.

**i18n:** Czech (`cs`) and English (`en`) via i18next. Translations in `src/assets/locales/{cs,en}/translation.json`. `src/app/i18n.ts` has one i18next instance per language, `LocaleLayout` picks one by the URL.

**QR codes:** Generated using the SPAYD payment standard (`src/tooling/spayd-generator.ts`). Running `yarn qr:generate` regenerates all QR PNGs from the data in `data-new.ts` and prints import statements to copy into the data file. Each QR encodes: IBAN (derived from CZ bank account + code), amount 100 CZK, and optional variable symbol.

**Deployment:** `.github/workflows/deploy.yml` runs lint, tests and build for every push; a push to `master` also publishes `build/` to GitHub Pages. After every `yarn build`, `src/tooling/prerender.mts` renders `src/index.server.tsx` in Node (no browser) and writes all pages incl. `/oblast/<slug>/` and `/en/oblast/<slug>/` (slugs come from `data-new.ts`), writes `sitemap.xml` and replaces `404.html` with the empty app shell. It fails when a page has a wrong language, no title, h1 or canonical URL, or an image is missing. Page title, description, canonical and hreflang are rendered by `<PageMeta>` (`src/app/page-meta.tsx`); tags with `data-default` in `index.html` are only for the error page. The first client render must match the pre-rendered HTML, otherwise React re-renders the whole page. Components are rendered in Node too, so `window` and `document` belong only in effects and event handlers.

React Router is used as a library with plain `BrowserRouter` on purpose. Links load whole pages, so data routers only make the bundle bigger, and the framework mode adds a script which needs `TextEncoderStream`, missing in Safari 13 and Firefox 78 (see `build.target` in `vite.config.mts`).

## Adding a new trailpark

1. Add entry to `data-new.ts` (assign a unique numeric `id`, choose a unique `slug`)
2. Run `yarn qr:generate` — it prints the import statement and writes the PNG
3. Copy the printed import into `data-new.ts`
4. Set `qrImage` field to the imported constant
5. Update `checkedAt` to today's date
6. Run `yarn test`
