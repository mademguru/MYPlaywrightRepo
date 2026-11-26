

import { chromium, Page, Browser } from 'playwright';

(async()=>{
    let browser:Browser=await chromium.launch({headless:false, channel:'chrome'});
    let page:Page=await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register'); 

    await page.getByRole('textbox',{name:'First Name'}).fill('testing');
    await page.getByRole('textbox',{name:'Last Name'}).fill('testing');

    await page.getByRole('textbox', {name:'E-Mail'}).fill('testing@example.com')

    await page.getByRole('radio',{name:'Yes'}).check();

    await page.getByRole('button', {name:'Continue'}).click();

    await page.getByRole('heading', {name:'Register Account'}).textContent().then((value)=>{
        console.log(value);
    });

    await page.getByRole('link', {name:'About Us'}).click();

    

    //role based locator for input field


})();