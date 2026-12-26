# PrispevkyNaBezky.cz

Simple FE app.

## Deploy to web (GH pages)

It also create a snapshot with react-snap to pre-render a web app into static HTML for SEO.

`yarn deploy`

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
