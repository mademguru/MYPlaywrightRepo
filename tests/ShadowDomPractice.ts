import {chromium, Page, Browser, BrowserContext, expect, Locator} from "@playwright/test";

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const context: BrowserContext = await browser.newContext();
    const page: Page = await context.newPage();
    await page.goto('https://selectorshub.com/shadow-dom-in-iframe/', {waitUntil:"load"});

    await page.frameLocator(`div[data-widget_type="html.default"] iframe[id='pact']`).locator('#tea').fill('Green Tea');

    //await page.locator('#tea').fill('Green Tea');
    await page.waitForTimeout(2000);
})();