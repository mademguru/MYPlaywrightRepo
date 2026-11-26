import {Browser, chromium, expect, Page} from '@playwright/test';

(async()=>{
    let browser:Browser=await chromium.launch({headless: false, channel: 'chromium'});  
    let page:Page=await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    await page.locator('#input-firstname').focus();
    await page.keyboard.press('CapsLock');
    await page.locator('#input-firstname').pressSequentially('Mohan', {delay: 100});
    await page.keyboard.press('Tab');
    await page.keyboard.type('Reddi', {delay: 100});
    await page.keyboard.press('Tab');
    console.log(getRandomEmail());
    await page.keyboard.type(getRandomEmail(), {delay: 100});
    await page.keyboard.press('Tab');
    await page.keyboard.type('1234567890', {delay: 100});   
    await page.keyboard.press('Tab');
    await page.keyboard.type('Mohan@123', {delay: 100});
    await page.keyboard.press('Tab');
    await page.keyboard.type('Mohan@123', {delay: 100});
    await page.keyboard.press('Tab');
    await page.keyboard.type('Mohan@123', {delay: 100});
    await page.keyboard.press('Tab');
    //await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    await page.waitForTimeout(2000); // Wait for 2 seconds to observe the action
    await page.keyboard.press('Enter');

   

})();


function getRandomEmail():string{

    return  'Test'+Date.now().toString()+'@test.com';
}