# Project guide

## Run locally

1. Install Node.js 20 or later.
2. Clone this repository.
3. Run `npm install`.
4. Run `npx playwright install chromium`.
5. Run `npm test`.
6. Open the report with `npm run report`.

## Test selection

Run a single case with `npx playwright test -g P0-001`. Run the tests in headed mode with `npm run test:headed`. Set `BROWSER=firefox` or `BROWSER=webkit` to choose another supported browser. Browser projects are configured in `playwright.config.ts`.

## Environment variables

`BASE_URL` defaults to `https://www.amazon.in`; `BROWSER` defaults to `chromium`; `HEADLESS` defaults to `true`. Copy `.env.example` to `.env` for local overrides. Do not add credentials, cookies, or browser storage state to Git.

## Failure investigation

Open `playwright-report/index.html` after a run. Playwright retains screenshots, traces, and videos for failed tests in `test-results/`. CI retries once to handle transient network/site failures; review the original attempt and retry details.

## Live site and safety

Amazon.in may show regional variations, sign-in prompts, unavailable products, or bot-protection pages. If CAPTCHA/bot protection appears, the test reports a blocker and stops. Do not attempt to solve or bypass it. The suite adds a product to a browser cart but never checks out or submits an order.

## Test status

No pass/fail result is asserted until the suite is actually run. Use the GitHub Actions tab after pushing or use local execution to generate a genuine report.