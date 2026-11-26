import { chromium, Browser,firefox, Page, expect } from "@playwright/test";

(async()=>{
        //let browser:Browser= await chromium.launch({headless:false, channel:'chrome'});

        let browserEdge:Browser=await chromium.launch({headless:false, channel:'msedge'});

        let page:Page=await browserEdge.newPage();

        await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
        let title:String= await page.title();
        expect(title).toBe('Account Login');//await browser.close();

       let url:String= await page.url();

       expect(url).toBe(`https://naveenautomationlabs.com/opencart/index.php?route=account/login`);

       await page.locator('#input-email').fill('naveen@gmail.com');
        await page.locator('#input-password').fill('naveen@123');

       
})();







