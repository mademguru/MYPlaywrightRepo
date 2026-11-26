import {Browser, Page, chromium, expect} from '@playwright/test';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();

    page.on('dialog',async dialog =>{
        if(dialog.type() === 'prompt'){
            await dialog.accept('Naveen AutomationLabs');
            console.log(dialog.message());
        }
        else if(dialog.type() === 'alert'){
            await dialog.accept();
            console.log(dialog.message());
        }
        else if(dialog.type() === 'confirm'){
            await dialog.accept();
            console.log(dialog.message());
        }
    });
    
    //how to handle alert, confirm and prompt in playwright
    //by using dialog based listener method we can handle all three types of alerts in playwright
    //those dialog based listener method will be triggered whenever there is an alert, 
    // confirm or prompt in the webpage and we can handle those alerts based on the type of the dialog

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    await page.getByText('Click for JS Prompt').click();

    await page.waitForTimeout(2000);

    await page.getByText('Click for JS Alert').click();

     await page.waitForTimeout(2000);

    await page.getByText('Click for JS Confirm').click();

    await page.waitForTimeout(2000);

    page.off('dialog', async()=>{}); //to remove the dialog listener method from the page object we can use page.off() method and pass the same event name and the same callback function as we used in page.on() method to add the dialog listener method to the page object
})();