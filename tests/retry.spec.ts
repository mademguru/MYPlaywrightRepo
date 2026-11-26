import { ChromiumBrowser, chromium, Page, expect, test } from "@playwright/test";
  
test('title test', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/');
    await expect(page).toHaveTitle('Your Store11');
});
