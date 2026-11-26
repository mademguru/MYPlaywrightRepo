import{chromium, Page, Browser, Locator, expect} from '@playwright/test';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();
    await page.goto('https://the-internet.herokuapp.com/drag_and_drop');

    const source: Locator= await page.locator('#column-a');
    const target: Locator= await page.locator('#column-b');

    await source.dragTo(target);

    await expect(target).toContainText('A');


})();