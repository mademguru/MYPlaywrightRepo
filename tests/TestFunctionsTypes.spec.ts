import { Page, expect,BrowserContext, Browser, test  } from "@playwright/test";

test('Title Test', async({page, browserName})=>{
    test.skip(browserName === 'firefox', 'Feature is not supported in firefox');
    await page.goto('https://naveenautomationlabs.com/opencart/');
    expect(page).toHaveTitle('Account Login');
});

test.skip('URL Test', async({page})=>{
      await page.goto('https://naveenautomationlabs.com/opencart/');
    expect(page).toHaveURL(/.*account\/login.*/);
});

test.skip('headers test', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/');
    const headers = page.locator('h2');
    await expect(headers).toHaveCount(2);
})