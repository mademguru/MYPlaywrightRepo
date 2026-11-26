import{chromium, Browser, Page, expect} from '@playwright/test';
import { channel } from 'node:diagnostics_channel';

(async()=>{

    let browser:Browser=await chromium.launch({headless:false, channel:'chrome'});
      let page:Page=await browser.newPage();

      await page.goto('https://www.google.com');
      console.log(await page.title());

      await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
      console.log(await page.title());

      await page.goBack();
        console.log(await page.title());

        await page.goForward(); 
        console.log(await page.title());

        await page.reload();
        console.log(await page.title());



})();