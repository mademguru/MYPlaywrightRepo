import {chromium, Page, Browser, BrowserContext} from '@playwright/test';
import { JsonReader } from './JsonReader.ts';

(async()=>{
     let browser: Browser = await chromium.launch({headless:false, channel:'chrome'});
     await browser.newContext();
     let page: Page = await browser.newPage();
     await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html');

     await page.getByTestId('username-input').fill('testing');

     await page.getByTestId('email-input').fill('email-input');

     await page.getByTestId('password-input').fill('Testing@1234');

     await page.getByTitle('naveenopencart').click();

     //only images 
     //await page.getByAltText('naveenopencart').click();

     //data-test-id
     //await page.getByTestId('naveenopencart').click();

     //check placeholder
     //await page.getByPlaceholder('Username').fill('testing');

     //check label
        //await page.getByLabel('Username').fill('testing');
})();


  let config = JsonReader.readJson('./config/.env.qa');