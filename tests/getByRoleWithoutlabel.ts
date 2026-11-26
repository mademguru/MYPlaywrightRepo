import {chromium, Browser, Page} from '@playwright/test';

(async()=>{
    let browser:Browser=await chromium.launch({headless:false, channel:'chrome'});
    await browser.newContext();
    let page:Page=await browser.newPage();
    await page.goto('https://classic.freecrm.com/register/');

    //Note: 1. label text or aria-label 
             //2. check for Placeholder value for the name

//await page.getByRole('textbox', {name:'First Name'}).fill('Mohan');

await page.getByRole('textbox', {name:'email-input'}).fill('test');

await page.getByRole('checkbox').check();

await page.waitForTimeout(5000);

await page.getByRole('checkbox').check();

})();