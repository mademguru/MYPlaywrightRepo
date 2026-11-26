import {chromium, Browser, test, Page, Locator} from '@playwright/test';

(async()=>{
        const browser: Browser = await chromium.launch(
            {
            headless: false,
             channel: 'chromium'
            });
        const page: Page = await browser.newPage();
        await page.goto('https://classic.freecrm.com/register');

        let submitBtn: Locator= page.locator('#submitButton');

        await submitBtn.isVisible() ? console.log('submit button is visible') : 
        console.log('submit button is not visible');

        await submitBtn.isEnabled() ? console.log('submit button is enabled') : 
        console.log('submit button is not enabled');

        await submitBtn.isDisabled() ? console.log('submit button is disabled') :
        console.log('submit button is not disabled');   

        const agreeTermsCheckbox = await page.locator('[name="agreeTerms"]');
        await agreeTermsCheckbox.check();  

        await agreeTermsCheckbox.isChecked() ? console.log('checkbox is checked') :
        console.log('checkbox is not checked');

        await agreeTermsCheckbox.isChecked()? console.log('Checkbox is checked'): console.log('Checkbox is not checked');


        


            
            




})();
