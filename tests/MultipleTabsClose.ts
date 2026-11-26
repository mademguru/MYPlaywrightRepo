import { ChromiumBrowser, chromium, Page, Locator,  } from "playwright";

(async()=>{

    const browser:ChromiumBrowser  =await chromium.launch({headless:false, channel:'chromium'});
    const page:Page = await browser.newPage();

    await page.goto('https://orangehrm.com/orangehrm-30-day-trial/');

    let [LinkedInPage] =await Promise.all([
        page.waitForEvent('popup'),
        page.locator(`//a[contains(@href,'LinkedIn')]`).click() //wait for new page/tab
    ]);

      let [FaceBookPage] =await Promise.all([
        page.waitForEvent('popup'),
        page.locator(`//a[contains(@href,'Facebook')]`).click() //wait for new page/tab
    ]);

      let [TwitterPage] =await Promise.all([
        page.waitForEvent('popup'),
        page.locator(`//a[contains(@href,'Twitter')]`).click() //wait for new page/tab
    ]);

    console.log(await LinkedInPage.url());
    console.log(await FaceBookPage.url());
    console.log(await TwitterPage.url());

    await LinkedInPage.close();
    await FaceBookPage.close();
    await TwitterPage.close();
})