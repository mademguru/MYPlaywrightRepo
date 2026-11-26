import { ChromiumBrowser, Page, Locator, Dialog, chromium, Browser } from "playwright";

(async()=>{
    const browser:Browser = await chromium.launch({headless:false, channel:'chromium'});
   const page:Page = await browser.newPage();
   await page.goto('https://orangehrm.com/orangehrm-30-day-trial/');

  let [newTab]=await Promise.all([
    page.waitForEvent('popup'),
    page.locator(`//a[contains(@href,'LinkedIn')]`).click() //wait for new page/tab

   ]);

   await newTab.waitForLoadState();

})()