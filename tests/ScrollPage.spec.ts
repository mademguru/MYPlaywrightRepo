import { Page, Browser, chromium, expect } from "@playwright/test";

(async()=>{
      let browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
   let page: Page = await browser.newPage();
  await page.goto("url");

  //ScrollIntoViewNeeded

  await page.locator("//a[contains(text(), 'Careers')]").scrollIntoViewIfNeeded();

  await page.waitForTimeout(5000);


  await page.locator("//a[contains(text(), 'Careers')]").click();

  await page.locator("//a[contains(text(), 'Careers')]").nth(2).click();

  await page.evaluate(()=> window.scrollBy(0,1000));

  await page.evaluate(()=> window.scrollTo(0, document.body.scrollHeight));
  
  await page.waitForTimeout(2000);

  //scrollup to page

  await page.evaluate(()=> window.scrollTo(document.body.scrollHeight, 0));

  //scrol down of the page


  

  



   
})