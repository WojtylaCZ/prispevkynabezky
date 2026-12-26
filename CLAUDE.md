# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn start        # Dev server (opens in Brave browser)
yarn build        # Production build (post-build pre-renders pages, see Deployment)
yarn test         # Run tests (incl. a check that every QR code matches the account in data-new.ts)
yarn lint         # TypeScript + ESLint
yarn deploy       # Build + deploy to GitHub Pages (prispevkynabezky.cz)

yarn qr:generate  # Regenerate QR code PNGs from data-new.ts
```

## Architecture

This is a React 19 + TypeScript site built with Vite (`vite.config.mts`) for [PrispevkyNaBezky.cz](https://prispevkynabezky.cz) — a Czech directory of cross-country ski trail operators with bank account/QR payment info so visitors can donate to trail maintenance.

**Routing:** `/:locale?` renders `<Main>` (all regions; the URL hash, e.g. `/#krkonose`, shows only one of them), `/:locale?/oblast/:trailparkSlug` renders `<TrailparkPage>`. Locale is detected from the URL path (`cs` or `en`). Invalid locales/slugs redirect to `/`.

**Data flow:**
- `src/assets/data/data-new.ts` is the data source — an array of `District` objects, each containing `Trailpark[]`
- `Trailpark` type is defined in `src/app/trailpark.tsx` and includes: id, name, slug, bankAccountNumber, variableSymbol, transparentBankAccountUrl, url, facebookPageUrl, operator, checkedAt, qrImage
- QR PNG images live in `src/assets/data/qr-codes-new/` and are named `Id{id}_{accountNumber}_{bankCode}.png`

**Styles:** Everything is in `src/index.css`, without a UI library. Do not use the `style` attribute: react-snap pre-renders pages in an old Chromium, which drops inline styles it does not know (`clamp`, `max`, `gap`…).

**i18n:** Czech (`cs`) and English (`en`) via i18next. Translations in `src/assets/locales/{cs,en}/translation.json`. Language detection reads from URL path.

**QR codes:** Generated using the SPAYD payment standard (`src/tooling/spayd-generator.ts`). Running `yarn qr:generate` regenerates all QR PNGs from the data in `data-new.ts` and prints import statements to copy into the data file. Each QR encodes: IBAN (derived from CZ bank account + code), amount 100 CZK, and optional variable symbol.

**Deployment:** `yarn deploy` uses `gh-pages`. After every `yarn build`, `src/tooling/prerender.ts` runs `react-snap` and pre-renders all pages incl. `/oblast/<slug>/` and `/en/oblast/<slug>/` (slugs come from `data-new.ts`), writes `sitemap.xml` and replaces `404.html` with the empty app shell. Page title, description, canonical and hreflang are set by `usePageMeta` (`src/app/page-meta.ts`). The first client render must match the pre-rendered HTML, otherwise React re-renders the whole page. The pre-rendering browser is Chromium 78, so `build.target` in `vite.config.mts` must include `chrome78` as long as react-snap is used.

## Adding a new trailpark

1. Add entry to `data-new.ts` (assign a unique numeric `id`, choose a unique `slug`)
2. Run `yarn qr:generate` — it prints the import statement and writes the PNG
3. Copy the printed import into `data-new.ts`
4. Set `qrImage` field to the imported constant
5. Update `checkedAt` to today's date
6. Run `yarn test`
