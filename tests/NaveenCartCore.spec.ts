import { test, expect } from "@playwright/test";

test('Naveen Cart Core Test', async ({page})=>{
        
        await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

       let title:String= await page.title();

       let url:String= await page.url();

       console.log(`Url is ${url}`);

       expect(title).toBe('Account Login');

        await page.locator('input#input-email').fill('example@gmail.com');

        await page.locator('input#input-password').fill('example@123');

        await page.locator(`input[value='Login']`).click();

        await page.close();
        
        //clearawait browser.close();
});