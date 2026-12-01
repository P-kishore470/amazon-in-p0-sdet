# Amazon.in P0 Test Cases

Scope: shopping journeys only. No account creation, checkout, payment, OTP, CAPTCHA, or bot-protection bypass.

| Test ID | Priority | Scenario | Steps | Expected result |
|---|---|---|---|---|
| P0-001 | P0 | Homepage availability | Open Amazon.in and inspect search/cart | Homepage and primary controls are visible |
| P0-002 | P0 | Product search | Search configured product term | Search results and first result are visible |
| P0-003 | P0 | Product details | Open first search result | Product details and title are visible |
| P0-004 | P0 | Add to cart | Add selected product | Amazon shows add-to-cart confirmation |
| P0-005 | P0 | Cart contents | Add product and open cart | Selected product appears in cart |

Test data is in test-data/products.json. Each test uses an independent browser context. Playwright auto-waiting is used; no fixed sleeps. CAPTCHA/bot-protection stops the test without bypass attempts. Add-to-cart does not place an order. Generate a genuine report by running the suite; no results are fabricated.