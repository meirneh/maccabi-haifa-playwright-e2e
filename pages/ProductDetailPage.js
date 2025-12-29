import BasePage from "./BasePage.js";
import { expect } from "@playwright/test";

export default class ProductDetailPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;

    this.addToCartBtn = page.locator("[data-test='add-to-cart']").first();
    this.page.locator('a[aria-label="Open cart"][href="/cart"]');
    this.productTitle = page.locator("h1").first();
    this.cartButton = page
      .locator('a[aria-label="Open cart"][href="/cart"]')
      .first();
  }

  async getProductName() {
    await expect(this.productTitle).toBeVisible({ timeout: 15000 });
    return (await this.productTitle.innerText()).trim();
  }

  async addToCart() {
    await expect(this.page).toHaveURL(/\/products\//);
    await this.isElementVisible(this.addToCartBtn);
    await this.isElementEnable(this.addToCartBtn);
    await this.clickElement(this.addToCartBtn);
    await this.waitForElementEnabled(this.addToCartBtn, 15000);
  }

  async goToCartPage() {
    await this.isElementVisible(this.cartButton);
    await this.clickElement(this.cartButton);
    await expect(this.page).toHaveURL(/\/cart/);
  }
}
