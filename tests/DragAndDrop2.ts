import {chromium, Page, Browser, Locator, expect} from '@playwright/test';

(async()=>{

     let browser:Browser=await chromium.launch({headless:false, channel:'chromium'});

     let page:Page=await browser.newPage();

     await page.goto('https://jqueryui.com/droppable/');

     await page.frameLocator('iframe.demo-frame').locator('#draggable').dragTo(page.frameLocator('iframe.demo-frame').locator('#droppable'));

     await expect(page.frameLocator('iframe.demo-frame').locator('#droppable')).toContainText('Dropped!');

    await browser.close();

    await page.locator('').click({button:'right'});

    await page.locator('').click({clickCount:2});

    await page.locator('').hover();

    await page.locator('source').dragTo(page.locator('target'));    

    //await page.locator('').scrollIntoViewIfNeeded();

    



})();
