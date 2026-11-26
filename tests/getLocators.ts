import {Browser, chromium, expect, Page} from '@playwright/test';

(async ()=>{
    let browser:Browser=await chromium.launch({headless:false});
    let page:Page=await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
 

    //<img alt="naveenopencart" src="https://naveenautomationlabs.com/opencart/image/catalog/logo.png" class="img-responsive">
    await page.getByAltText('naveenopencart').click();

    
})();