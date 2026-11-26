import{chromium, Page, Browser, Locator, expect} from '@playwright/test';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();
    await page.goto('https://react-select.com/home');
    await page.locator('div.select__value-container.css-hlgwow').first().click();
    await page.getByText('Orange').first().click();
    
})();