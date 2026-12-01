import { expect, Locator, Page } from "@playwright/test";

export class AmazonPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get searchBox(): Locator {
    return this.page.locator("#twotabsearchtextbox");
  }

  get searchButton(): Locator {
    return this.page.locator("#nav-search-submit-button");
  }

  get cartLink(): Locator {
    return this.page.locator("#nav-cart");
  }

  async openHome(): Promise<void> {
    await this.page.goto("/", { waitUntil: "domcontentloaded" });
    await this.assertNoChallenge();
  }

  async assertNoChallenge(): Promise<void> {
    const title = await this.page.title().catch(() => "");
    const url = this.page.url();
    const bodyText = await this.page.locator("body").innerText().catch(() => "");
    const challenge = await this.page
      .locator(
        'form[action*="validateCaptcha"], input[name="captchacharacters"], #captchacharacters, img[src*="captcha"]'
      )
      .first()
      .isVisible()
      .catch(() => false);
    const challengeText =
      /robot check|enter the characters|captcha|automated access|unusual traffic|sorry, we just need to make sure you're not a robot/i;

    if (
      challenge ||
      /captcha|validatecaptcha/i.test(url) ||
      challengeText.test(title) ||
      challengeText.test(bodyText.slice(0, 5000))
    ) {
      throw new Error(
        `Amazon bot-protection/CAPTCHA page detected (title: "${title}", URL: ${url}). Test stopped; no bypass is attempted.`
      );
    }
  }

  async searchFor(term: string): Promise<void> {
    await expect(this.searchBox).toBeVisible();
    await this.searchBox.fill(term);
    await this.searchButton.click();
    await this.page.waitForLoadState("domcontentloaded");
    await this.assertNoChallenge();

    try {
      await expect(this.searchResults.first()).toBeVisible({ timeout: 25000 });
      await expect(this.firstResultLink).toBeVisible({ timeout: 10000 });
    } catch {
      await this.assertNoChallenge();
      throw new Error(await this.pageFailureDetails("Amazon search results did not render"));
    }
  }

  get searchResults(): Locator {
    return this.page.locator(
      'div.s-main-slot [data-component-type="s-search-result"], [data-component-type="s-search-result"]'
    );
  }

  get firstResultLink(): Locator {
    return this.searchResults
      .first()
      .locator('h2 a.a-link-normal, h2 a, a[href*="/dp/"]')
      .first();
  }

  async openFirstSearchResult(): Promise<void> {
    await expect(this.firstResultLink).toBeVisible();
    const target = await this.firstResultLink.getAttribute("target");

    if (target === "_blank") {
      const [popup] = await Promise.all([
        this.page.waitForEvent("popup"),
        this.firstResultLink.click()
      ]);
      this.page = popup;
      await this.page.waitForLoadState("domcontentloaded");
    } else {
      const previousUrl = this.page.url();
      await this.firstResultLink.click();
      await this.page.waitForURL(url => url.toString() !== previousUrl, {
        timeout: 20000
      }).catch(() => undefined);
      await this.page.waitForLoadState("domcontentloaded");
    }

    await this.assertNoChallenge();
    try {
      await expect(this.productTitle).toBeVisible({ timeout: 20000 });
    } catch {
      await this.assertNoChallenge();
      throw new Error(await this.pageFailureDetails("Product details page did not render after selecting the first result"));
    }
  }

  async pageFailureDetails(reason: string): Promise<string> {
    const title = await this.page.title().catch(() => "Unavailable");
    const url = this.page.url();
    const bodyPreview = (await this.page.locator("body").innerText().catch(() => ""))
      .replace(/\\s+/g, " ")
      .slice(0, 700);
    return `${reason}. Page title: "${title}". URL: ${url}. Page text preview: "${bodyPreview}". Review the attached screenshot and trace.`;
  }

  get productTitle(): Locator {
    return this.page.locator("#productTitle");
  }

  get addToCartButton(): Locator {
    return this.page.locator("#add-to-cart-button");
  }

  get addToCartConfirmation(): Locator {
    return this.page.locator(
      "#NATC_SMART_WAGON_CONF_MSG_SUCCESS, #huc-v2-order-row-confirm-text"
    );
  }

  async addCurrentProductToCart(): Promise<void> {
    try {
      await expect(this.addToCartButton).toBeVisible({ timeout: 15000 });
    } catch {
      await this.assertNoChallenge();
      throw new Error(await this.pageFailureDetails("Add-to-cart button was not available on the product page"));
    }
    await this.addToCartButton.click();
    await this.assertNoChallenge();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
    await this.page.waitForLoadState("domcontentloaded");
    await this.assertNoChallenge();
  }

  get cartItems(): Locator {
    return this.page.locator('[data-itemtype="active"], .sc-list-item');
  }
}
