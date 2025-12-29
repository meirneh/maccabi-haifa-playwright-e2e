import BasePage from "./BasePage";

export default class HomeClubPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;

    // antd modal that sometimes blocks clicks
    this.modalWrap = page.locator(".ant-modal-wrap.ant-modal-centered");
    this.modalCloseBtn = page.locator(".ant-modal-close");

    // (It's kept in case you want to use click again later)
    this.storeClubTab = page.getByRole("link", { name: "חנות המועדון" });
  }

  async openClubSite() {
    await this.page.goto("https://www.mhaifafc.com/", {
      waitUntil: "domcontentloaded",
    });
    return this;
  }

  async closeModalIfPresent() {
    const visible = await this.modalWrap
      .isVisible({ timeout: 2000 })
      .catch(() => false);
    if (visible) {
      await this.clickElement(this.modalCloseBtn);
      await this.modalWrap.waitFor({ state: "hidden", timeout: 10000 });
    }
    return this;
  }

  // Direct navigation to the store (robust for completing the E2E)
  async goToStoreClub() {
    await this.closeModalIfPresent();
    await this.page.goto("https://shop.mhaifafc.com/", {
      waitUntil: "domcontentloaded",
    });
    return this;
  }
}
