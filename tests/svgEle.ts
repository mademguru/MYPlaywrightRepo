import { chromium, Browser, BrowserContext, Page, expect, Locator } from "@playwright/test";    

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const context: BrowserContext = await browser.newContext();
    const page: Page = await context.newPage();
    await page.goto('https://www.flipkart.com/');

    //xpath
    //*[local-name()='svg' and @fill='none']

    ////*[name()='svg' and @id='map-svg']//*[name()='g' and @id='regions']/*[name()='g' and @class='region']

})();