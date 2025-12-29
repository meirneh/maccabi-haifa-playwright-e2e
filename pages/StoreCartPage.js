import BasePage from "./BasePage.js";
import { expect } from "@playwright/test";

export default class StoreCartPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.productName = page.locator('a[href*="/products/"]').first();
  }

  async getProducName() {
    await this.waitForElementVisibility(this.productName, 1500)
    return await this.getElementText(this.productName);
  }

  async verifyProductName(expectedName) {
    const actualName = await this.getProducName();
    expect(actualName).toEqual(expectedName);
  }
}
