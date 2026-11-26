import {chromium, Browser, Page, expect} from '@playwright/test'


(async()=>{
      let browser:Browser=await chromium.launch({headless: true, channel:'chrome'});

     let page:Page= await browser.newPage();

     await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

     await page.locator('#input-firstname').focus();

     await page.locator('#input-firstname').pressSequentially('Mohan', {delay: 100});   

     await page.keyboard.press('Tab');

     await page.keyboard.type('Reddi', {delay: 100});

     await page.keyboard.press('Tab');  

    await page.keyboard.type('mohanreddy@gmail.com', {delay: 100});

    await page.keyboard.press('Tab');

    await page.keyboard.type('1234567890', {delay: 100});

    await page.keyboard.press('Tab');

    await page.keyboard.type('Mohan@123', {delay: 100});

    await page.keyboard.press('Tab');

    await page.keyboard.type('Mohan@123', {delay: 100});

    await page.keyboard.press('Tab');

    await page.keyboard.type('Mohan@123', {delay: 100});

    await page.keyboard.press('Tab');

    await page.keyboard.press('Enter');

    await page.keyboard.press('Tab');

    await page.keyboard.press('Tab');
    
    await page.keyboard.press('Space');

})();