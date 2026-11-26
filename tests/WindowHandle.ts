
import { expect } from "@playwright/test";
import { chromium, Page } from "playwright";


(async()=>{
    const browser = await chromium.launch({headless:false, channel:'chromium'});

   const brwCxt= await browser.newContext();

  // await brwCxt.newPage();

   const page:Page = await brwCxt.newPage();

  await page.goto('https://orangehrm.com/orangehrm-30-day-trial/');

  let orangeHRMPageTitle = await page.title();



   await page.locator(`//a[contains(@href,'LinkedIn')]`).click();
    await page.locator(`//a[contains(@href,'Facebook')]`).click();
     await page.locator(`//a[contains(@href,'Twitter')]`).click();

    let pages: Page[] = brwCxt.pages();//return all the open pages/tabs in the current browser context

     brwCxt.pages().forEach(async p=>{
        console.log(await p.title());
        if(!(await p.title() === orangeHRMPageTitle)){
            await p.close();
        }

     });

     await page.bringToFront();
console.log(`Parent page title `+await page.title());




})();