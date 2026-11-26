import {test, Page, expect} from '@playwright/test';

 

test.use({storageState:'auth/session.json'});
test(`navigate to cart page`, async({page})=>{
        await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");

       // await page.waitForTimeout(13000);


});
