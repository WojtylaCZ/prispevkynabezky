# PrispevkyNaBezky.cz

Simple FE app.

## Deploy to web (GH pages)

Pages are pre-rendered into static HTML for SEO. Node 24 is required (`nvm use`).

Every push runs `.github/workflows/deploy.yml`: checks, tests and build. Push to `master` also deploys the website; when anything fails, the current one stays. To deploy again without a new commit, use Actions → Test and deploy → Run workflow on GitHub.

## Regenerate QR codes.

from CLI: `yarn run qrcode -q 0 -o test.png "SPD*1.0*AM:300*CC:CZK*ACC:CZ4303000000000255899476*MSG:prispevek"`

from code: `yarn qr:generate`

## Available Scripts

In the project directory, you can run:

### `yarn start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.

### `yarn test`

Launches the test runner in the interactive watch mode.

### `yarn build`

Builds the app for production to the `build` folder.\
Pages are pre-rendered into static HTML afterwards.

### `yarn lint`

Checks types (TypeScript) and code (ESLint).
