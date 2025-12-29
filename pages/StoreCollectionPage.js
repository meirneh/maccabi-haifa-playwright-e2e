import BasePage from "./BasePage.js";
import { expect } from "@playwright/test";

export default class StoreCollectionPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.productLinks = page.locator('a[href*="/products/"]');
  }

  async selectProductByName(expectedName) {
    const productLink = this.page
      .locator('a[href*="/products/"]')
      .filter({ hasText: expectedName })
      .first();
    await this.isElementVisible(productLink);

    const title = productLink
      .locator("div.w-full.text-primary.text-lg.font-medium")
      .first();
    const actualName = (
      (await title.innerText().catch(() => "")) ||
      (await productLink.innerText())
    ).trim();

    await this.clickElement(productLink);
    await expect(this.page).toHaveURL(/\/products\//);

    return { productName: actualName };
  }
}
