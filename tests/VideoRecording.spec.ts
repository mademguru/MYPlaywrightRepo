import { chromium, Browser,  test, Locator, Page, BrowserContext} from "@playwright/test";

test.use({
  video: {
    mode: "on",
    size: { width: 800, height: 600 },
  },

});

test("test1", async ({ page }) => {
  await page.goto("https://www.naveenautomationlabs.com/");
  
});