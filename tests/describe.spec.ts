
import {expect, chromium, test, BrowserContext, Page} from "@playwright/test";

test.describe('Test Suite', ()=>{

test('URL test', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/');
     await expect(page).toHaveURL(/.*account\/login.*/);    
})

test('header is visible', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/');
     await expect(page.getByText('Returning Customer', {exact:true})).toBeVisible();
})

test('email id visisble', async({page, browserName})=>{
   // test.slow(browserName === 'firefox', 'This test is slow in firefox');
     test.slow();
    await page.goto('https://naveenautomationlabs.com/opencart/');
    await expect(page.getByRole('textbox', {name:'E-Mail Address'})).toBeVisible();

});

});




