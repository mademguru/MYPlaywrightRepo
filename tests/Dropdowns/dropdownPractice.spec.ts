
import {chromium, Page, Browser} from '@playwright/test';

(async ()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    let data1:string []=[];

    (await page.locator('select#dropdown-class-example').allTextContents()).forEach((option: string)=>{
        console.log(option);
    })

    const actual: string []= data1;

   


})();


(async()=>{
       const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
        const page: Page = await browser.newPage();
        await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
})()