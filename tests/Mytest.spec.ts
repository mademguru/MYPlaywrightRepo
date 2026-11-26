import {test, expect} from '@playwright/test';
import { CLIENT_RENEG_WINDOW } from 'node:tls';

test('title test', async({page, browserName})=>{
   // test.skip(browserName === 'firefox', 'Feature is not supported in firefox');
    await page.goto('https://naveenautomationlabs.com/opencart/');
    await expect(page).toHaveTitle('Your Store');
    
})

test.only('URL test', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/');
     await expect(page).toHaveURL(/.*account\/login.*/);    
})

test.skip('header is visible', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/');
     await expect(page.getByText('Returning Customer', {exact:true})).toBeVisible();
})

test.only('email id visisble', async({page, browserName})=>{
   // test.slow(browserName === 'firefox', 'This test is slow in firefox');
     test.slow();
    await page.goto('https://naveenautomationlabs.com/opencart/');
    await expect(page.getByRole('textbox', {name:'E-Mail Address'})).toBeVisible();

});

test.fixme('password is visible', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/');
  
})

test.fail('Deliverlatly fail', async({page})=>{
    test.fail();
    await page.goto('https://naveenautomationlabs.com/opencart/');
    await expect(page.getByRole('button', {name:'Login'})).toBeVisible();
});


