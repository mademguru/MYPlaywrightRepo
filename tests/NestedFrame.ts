import {Page, Browser, chromium, Locator, expect, FrameLocator} from '@playwright/test';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();
    await page.goto('https://selectorshub.com/iframe-scenario/');

     // await page.locator('#pact1').first().contentFrame().locator('inp_val').fill('Frame1');

     const frame1: FrameLocator = page.frameLocator(`//iframe[@id='pact1']/parent::div/iframe`);

     const frame2: FrameLocator=frame1.frameLocator('#pact2');

     const frame3: FrameLocator=frame2.frameLocator('#pact3');

     await frame1.locator('input#inp_val').fill('Frame1');

     

     await frame2.locator('input#jex').fill('Frame2');

     await frame3.locator('input#glaf').fill('Frame3');

     await page.waitForTimeout(2000);

     await frame1.locator('input#inp_val').clear();

     await page.waitForTimeout(2000);

     await frame1.locator('input#inp_val').fill('Frame1 Updated');

     await page.locator('h3').textContent().then((text)=>{
        console.log(text);
     });

     await page.frames().forEach((f)=>{
        console.log(f.url());
     });

     

    //await frame2.getByPlaceholder('Current Crush Name').fill('Frame2');

    //await frame3.getByPlaceholder('Destiny').fill('Frame3');

})();