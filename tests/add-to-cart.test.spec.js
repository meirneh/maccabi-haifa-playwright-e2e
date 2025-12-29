import { test, chromium } from "@playwright/test";
import HomeClubPage from "../pages/HomeClubPage";
import StoreCollectionPage from "../pages/StoreCollectionPage";
import ProductDetailPage from "../pages/ProductDetailPage";
import StoreCartPage from "../pages/StoreCartPage";
import { PRODUCT_NAME } from "../utils/test-data.js";

/** @type {HomeClubPage} */
let homeClubPage;
/** @type {StoreCollectionPage} */
let storeCollectionPage;
/** @type {ProductDetailPage} */
let productDetailPage;
/** @type {StoreCartPage} */
let storeCartPage;

test.describe("Store Add to Cart", () => {
  let browser, context, page;
  test.beforeAll(async () => {
    browser = await chromium.launch({ channel: "chrome"}); 
    context = await browser.newContext();
    page = await context.newPage();

    homeClubPage = new HomeClubPage(page);
    storeCollectionPage = new StoreCollectionPage(page);
    productDetailPage = new ProductDetailPage(page);
    storeCartPage = new StoreCartPage(page);
  });

  test.afterAll(async () => {
    if (page) await page.close();
    if (context) await context.close();
    if (browser) await browser.close();
  });

  test("E2E - Add product to cart and verify it appears in cart", async () => {
    await homeClubPage.openClubSite();
    await homeClubPage.goToStoreClub();
    await storeCollectionPage.selectProductByName(PRODUCT_NAME);
    await productDetailPage.addToCart();
    await productDetailPage.goToCartPage();
    await storeCartPage.verifyProductName(PRODUCT_NAME); 
  });
});
