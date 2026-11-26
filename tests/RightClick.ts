import {chromium, Page, expect, Browser, Locator} from '@playwright/test';

(async()=>{
   let browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
   let page: Page = await browser.newPage();

   await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');

   await page.locator('span.context-menu-one').click({button: 'right'});

  let menuItems: string[]= await page.locator('li.context-menu-item.context-menu-icon span').allInnerTexts();

   console.log(menuItems);

  await page.getByText('Edit', {exact:true}).click();

  
 


   
})()