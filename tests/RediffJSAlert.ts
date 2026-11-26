import {chromium, Page, Browser, request, BrowserContext} from '@playwright/test';

(async ()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();

     page.on('dialog', async (dialog)=>{
        console.log(dialog.message());
        await dialog.accept('This is a prompt alert');

    });
    await page.goto('https://www.rediff.com/');

    await page.getByText('Sign in', {exact: true}).click();
})();