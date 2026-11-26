import {chromium, Page, Browser, Locator, expect} from '@playwright/test';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();
    await page.goto('https://www.spicejet.com/');

    await page.getByText('Add-ons', { exact: true }).hover();

    await page.getByTestId('test-id-SpiceAssurance').click();
})();