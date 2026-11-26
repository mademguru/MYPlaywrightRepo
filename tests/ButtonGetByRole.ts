import { chromium, Page, expect, Browser } from "@playwright/test";

(async()=>{
     let browser:Browser=await chromium.launch({headless:false, channel:'chrome'});

    let page:Page=await browser.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');


    await page.getByRole('button', {name:'Login'}).click(); 

    await page.getByRole('link', {name:'Continue'}).highlight();

    //input & button role should be button
    //link role should be link



    


})();