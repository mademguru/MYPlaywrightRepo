import {Browser, chromium, expect, Page} from '@playwright/test';

(async ()=>{
  let browser:Browser = await chromium.launch({headless:false, channel:'chrome'});
    let page:Page = await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');


    await page.getByAltText('naveenopencart').textContent().then((value)=>{
        console.log(value);
    });

     //await page.getByTestId
     //await page.get

})();