import {chromium, Browser, test, Page} from '@playwright/test';

(async()=>{
        const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
        const page: Page = await browser.newPage();
        await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

        await page.locator('input#input-email').getAttribute('name').then((attributedata)=>{
            console.log(attributedata);
        });

        //getAttribute will return the value of the attribute which is exists

        await page.locator('input#input-email').fill('test@email.com');


        //getAttribute ('value') this won't work 
        //because getAttribute will return the value of the attribute which is exists
        //getAtrribute() only work for other arribute but not for value
        //to get the value which is entered in the input field we have to use inputValue() method

        //using inputValue() method to get the value which is entered in the input field
        await page.locator('input#input-email').inputValue().then((entereddata)=>{
            console.log(entereddata);
        });

           let alldata: string[] = [];
            const textContents = await page.locator('input#values').allTextContents();
            console.log(textContents);
            textContents.forEach((data)=>{
                alldata.push(data);
            });

            const actualdata: string []= alldata;
            const expecteddata: string []= alldata.sort();

            JSON.stringify(actualdata)===JSON.stringify(expecteddata) ? 
                              console.log('data correct') : console.log('data incorrect');

            
            
})();