import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { AmazonPage } from "../pages/amazon.page";

const productData = JSON.parse(
  readFileSync(path.join(__dirname, "../test-data/products.json"), "utf-8")
) as { searchTerm: string };

test("P0-001 @smoke homepage loads with search and cart controls", async ({ page }) => {
  const amazon = new AmazonPage(page);
  await amazon.openHome();
  await expect(page).toHaveURL(/amazon\.in/);
  await expect(amazon.searchBox).toBeVisible();
  await expect(amazon.cartLink).toBeVisible();
});

test("P0-002 @smoke product search returns results", async ({ page }) => {
  const amazon = new AmazonPage(page);
  await amazon.openHome();
  await amazon.searchFor(productData.searchTerm);
  await expect(amazon.searchResults.first()).toBeVisible();
  await expect(amazon.firstResultLink).toBeVisible();
});

test("P0-003 first result opens product details", async ({ page }) => {
  const amazon = new AmazonPage(page);
  await amazon.openHome();
  await amazon.searchFor(productData.searchTerm);
  await amazon.openFirstSearchResult();
  await expect(amazon.productTitle).toBeVisible();
  await expect(amazon.productTitle).not.toBeEmpty();
});

test("P0-004 product can be added to cart", async ({ page }) => {
  const amazon = new AmazonPage(page);
  await amazon.openHome();
  await amazon.searchFor(productData.searchTerm);
  await amazon.openFirstSearchResult();
  await amazon.addCurrentProductToCart();
  await expect(amazon.addToCartConfirmation).toBeVisible();
});

test("P0-005 added product appears in cart", async ({ page }) => {
  const amazon = new AmazonPage(page);
  await amazon.openHome();
  await amazon.searchFor(productData.searchTerm);
  await amazon.openFirstSearchResult();
  const selectedTitle = (await amazon.productTitle.innerText()).trim();
  await amazon.addCurrentProductToCart();
  await expect(amazon.addToCartConfirmation).toBeVisible();
  await amazon.openCart();
  await expect(amazon.cartItems.first()).toBeVisible();
  await expect(page.getByText(selectedTitle, { exact: false }).first()).toBeVisible();
});