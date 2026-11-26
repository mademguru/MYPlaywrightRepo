import { chromium, Browser, Page, expect } from "@playwright/test";

(async()=>{
    const browser: Browser = await chromium.launch({headless:false, channel:'chromium'});

    const page:Page= await browser.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    const headingHTML = await page.getByRole('heading', {name:'Register Account'}).innerHTML();
    console.log(headingHTML);

    await page.locator('input#input-firstname').innerHTML().then((html)=>{
        console.log(html);
    });
    console.log('Bye..!');

    await page.locator('form.form-horizontal').innerHTML().then((html)=>{
        console.log(html);
    });

})();