import {chromium, test, Browser, Page} from '@playwright/test';

(async()=>{
    let browser:Browser=await chromium.launch({
        headless:false,
         channel:'chrome'
        });

       let page:Page= await browser.newPage();

      await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');


        //First Approach
       await page.getByText('Register Account', {exact:true}).highlight();

       //Second Approach
       //tag:text("textvalue")
      await page.locator('h1:text("Register Account")').highlight();

      //Third Approach
        await page.locator('h1', {hasText:'Register Account'}).highlight();



      // await page.locator('h1', {hasText:'Register Account'}).highlight();

     // await page.locator('a', {hasText:"Privacy Policy"}).highlight();


})();
