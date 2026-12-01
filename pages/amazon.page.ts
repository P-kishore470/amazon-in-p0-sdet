import { expect, Locator, Page } from "@playwright/test";

export class AmazonPage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.locator("#twotabsearchtextbox");
    this.searchButton = page.locator("#nav-search-submit-button");
    this.cartLink = page.locator("#nav-cart");
  }

  async openHome(): Promise<void> {
    await this.page.goto("/", { waitUntil: "domcontentloaded" });
    await this.assertNoChallenge();
  }

  async assertNoChallenge(): Promise<void> {
    const title = await this.page.title().catch(() => "");
    const url = this.page.url();
    const challenge = await this.page
      .locator('form[action*="validateCaptcha"], input[name="captchacharacters"], #captchacharacters')
      .first().isVisible().catch(() => false);
    if (challenge || /captcha|validatecaptcha/i.test(url) || /robot check|enter the characters|captcha/i.test(title)) {
      throw new Error("Amazon bot-protection/CAPTCHA detected. Test stopped; no bypass is attempted.");
    }
  }

  async searchFor(term: string): Promise<void> {
    await expect(this.searchBox).toBeVisible();
    await this.searchBox.fill(term);
    await this.searchButton.click();
    await this.page.waitForLoadState("domcontentloaded");
    await this.assertNoChallenge();
  }

  get searchResults(): Locator {
    return this.page.locator('[data-component-type="s-search-result"]');
  }

  get firstResultLink(): Locator {
    return this.searchResults.first().locator("h2 a");
  }

  async openFirstSearchResult(): Promise<void> {
    await expect(this.firstResultLink).toBeVisible();
    await this.firstResultLink.click();
    await this.page.waitForLoadState("domcontentloaded");
    await this.assertNoChallenge();
  }

  get productTitle(): Locator {
    return this.page.locator("#productTitle");
  }

  get addToCartButton(): Locator {
    return this.page.locator("#add-to-cart-button");
  }

  get addToCartConfirmation(): Locator {
    return this.page.locator("#NATC_SMART_WAGON_CONF_MSG_SUCCESS, #huc-v2-order-row-confirm-text");
  }

  async addCurrentProductToCart(): Promise<void> {
    await expect(this.addToCartButton).toBeVisible();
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