import {Browser, chromium, Page, BrowserContext, } from '@playwright/test';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    let newContext: BrowserContext = await browser.newContext({
            httpCredentials:{
                username:'admin',
                password:'admin'
            }
    });
    const page: Page = await newContext.newPage();
    await page.goto('https://the-internet.herokuapp.com/basic_auth');



})();