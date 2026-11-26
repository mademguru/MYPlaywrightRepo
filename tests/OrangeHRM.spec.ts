import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByText('John Doe').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
});

//what is traces in playwright.config.ts file
//traces in playwright.config.ts

//what is browser context in playwright
//A browser context in Playwright is an isolated environment within a single browser 
// instance that allows you to run multiple independent sessions. 
// Each context has its own cookies, local storage, and cache, 
// enabling you to simulate different users or scenarios without interference.

