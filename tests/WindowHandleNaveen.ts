import { ChromiumBrowser,chromium, Page, Browser} from "playwright";

(async()=>{
    const browser:Browser = await chromium.launch({headless:false, channel:'chromium'});
    const page:Page = await browser.newPage();

    await page.goto('https://orangehrm.com/orangehrm-30-day-trial/');

     const [newPage] = await Promise.all([
        await page.waitForEvent('popup'),
        await page.locator(`//a[contains(@href,'LinkedIn')]`).click() //wait for new page/tab
     ]);

    
     await newPage.waitForLoadState();
      await newPage.title();
      await newPage.url();
      await newPage.close();

      await page.waitForTimeout(2000);

      await page.bringToFront(); //bring the main page to front
      console.log(`Parent page title `+await page.title());



})