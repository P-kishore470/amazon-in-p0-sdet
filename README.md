# Amazon.in P0 UI Automation Suite

A Playwright + TypeScript test suite for five P0 shopping journeys on Amazon.in.

## P0 test coverage

| ID | Journey | Expected result |
|---|---|---|
| P0-001 | Homepage | Homepage, search and cart controls load |
| P0-002 | Product search | Search results appear |
| P0-003 | Product details | Product title is visible |
| P0-004 | Add to cart | Amazon confirms the item was added |
| P0-005 | Cart verification | Selected product appears in the cart |

Detailed scenarios: [TEST_CASES.md](TEST_CASES.md). Execution guide: [PROJECT_GUIDE.md](PROJECT_GUIDE.md).

## Requirements and quick start

- Node.js 20 or later
- npm 10 or later
- Internet access to Amazon.in

```bash
npm install
npx playwright install chromium
npm test
npm run report
```

Run headed: `npm run test:headed`. Run one case: `npx playwright test -g P0-002`.

## Project design

- Page Object Model: `pages/amazon.page.ts`
- Five independent tests: `tests/p0-shopping.spec.ts`
- External test data: `test-data/products.json`
- Environment settings: `.env.example`
- Browser, retries, HTML reporter and failure artifacts: `playwright.config.ts`
- CI: `.github/workflows/playwright.yml`

Set `BASE_URL`, `BROWSER` (`chromium`, `firefox`, or `webkit`), and `HEADLESS` through environment variables or a local `.env` file. Never commit credentials, cookies, or account data.

## Safety and live-site limitations

The suite does not create accounts, enter payment details, submit orders, or bypass OTP, CAPTCHA, or bot protection. CAPTCHA/bot-protection is reported as a blocker and no bypass is attempted. Amazon is a live third-party site; selectors, availability, regional prompts, and behavior can change. Add-to-cart tests do not place an order.

## Reports

The HTML report is generated in `playwright-report/`; failure screenshots, traces, and videos are in `test-results/`. No fabricated passing report is included. Run locally or inspect GitHub Actions to obtain genuine results.

This is a demonstration project and is not affiliated with or endorsed by Amazon.