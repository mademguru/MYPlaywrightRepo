import{Page, test, expect, chromium} from '@playwright/test';

test('check page title', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/', {waitUntil:'domcontentloaded'});
    //then user can perform login operations
    await page.title().then((title)=>{
        expect(title).toBe('Naveen AutomationLabs');
    })
})

