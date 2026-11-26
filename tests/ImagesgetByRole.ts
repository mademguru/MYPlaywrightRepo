import {Browser, chromium, Page, expect} from '@playwright/test';


(async()=>{
    let browser:Browser=await chromium.launch({headless:false, channel:'chrome'});
    await browser.newContext();
    let page:Page=await browser.newPage();
    //await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register'); 

    //await page.getByRole('img', {name:'naveenopencart'}).highlight();

    await page.goto("https://www.amazon.co.in/");

    await page.getByRole('img', {name:'Up to 45% off | Laptops'}).highlight();

    //getByRole, getAttribute, getByText, getByPlaceholder, getByLabel, getByTitle, getByAltText, getByTestId, getByRole,
    //  getByRole, getByRole

    //wt is async await in playwright
        //async: It allows you to write asynchronous code that looks and behaves like synchronous code.
        //await: It is used to wait for a promise to resolve or reject before moving on to the next line of code.
})();