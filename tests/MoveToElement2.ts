import {chromium, Page, Browser, Locator, expect} from '@playwright/test';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');  
    
    await page.locator('#mousehover').hover();
    
    await page.locator('a:has-text("Top")').click();    
    await page.waitForTimeout(2000); // Wait for 2 seconds to observe the action
    await browser.close();  

    await page.locator('').dblclick();
    
    await page.locator('').click({button: 'right'});// This line seems to be incomplete and may cause an error. Please review and complete it if necessary


})();