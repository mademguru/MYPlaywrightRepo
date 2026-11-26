import {Page, expect, chromium, Locator, Browser, test} from '@playwright/test';



test('test1', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    await expect(page.getByRole('navigation', {name: 'My Account'})).toBeHidden();
});

test('test2', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    await expect(page.getByRole('navigation', {name: 'My Account'})).toBeHidden();
});


test('test3', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    await expect(page.getByRole('navigation', {name: 'My Account'})).toBeHidden();
});

test('test4', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    await expect(page.getByRole('navigation', {name: 'My Account'})).toBeHidden();
});