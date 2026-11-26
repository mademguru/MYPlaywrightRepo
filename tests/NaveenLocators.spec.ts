
import {chromium, Page, expect, Browser, BrowserContext} from '@playwright/test'

(async()=>{
      let browser: Browser=await chromium.launch({headless:false, channel:'chrome'});
        let context:BrowserContext=await browser.newContext();
        let page:Page=await context.newPage();
        await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
        
        await page.getByPlaceholder('First Name').fill('Naveen');

        //await page.getByPlaceholder('Last Name').highlight();
        await page.getByPlaceholder('Last Name').fill('Automation');
        await page.getByPlaceholder('E-Mail').pressSequentially('mohan@gmail.com', {delay:1000});
        await page.getByPlaceholder('Telephone').fill('9876543210');
       // await page.getByPlaceholder('Password').pressSequentially('Selenium@12345', {delay:1000});
        await page.getByPlaceholder('Password Confirm').fill('Selenium@12345');

        await page.getByRole('radio', {name: 'Yes'}).check();

      
})();