import { expect } from "@playwright/test";
export default class BasePage {
  constructor(page) {
    this.page = page;
  }

  
  // === Actions ===
  async clickElement(locator) {
    await locator.click();
  }

  
  // === Verifications ===
  async isElementVisible(locator) {
    return await locator.isVisible();
  }

  async isElementEnable(locator) {
    return await locator.isEnabled();
  }

  async waitForElementVisibility(locator, timeout = 5000) {
    await locator.waitFor({ state: "visible", timeout });
  }

  async waitForElementEnabled(locator, timeout = 5000) {
    await expect(locator).toBeEnabled({ timeout });
  }

  async getElementText(locator) {
    return await locator.innerText();
  }

}
