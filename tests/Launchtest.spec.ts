import { chromium, Browser, Page, expect } from "@playwright/test";

(async()=>{
    let browser:Browser=await chromium.launch({headless:false, channel:'chrome'});
    let page:Page=await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/');
    await browser.close();

    await page.locator('text=Login').click();
})();