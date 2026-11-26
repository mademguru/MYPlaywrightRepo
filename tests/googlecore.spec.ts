import {Browser, chromium, expect, Page} from '@playwright/test';

//IIFE
(async ()=>{
       let browser:Browser=await chromium.launch({headless:false});
       let page:Page =await browser.newPage();
       await page.goto('https://www.facebook.com');
  let title:String= await page.title();
  
    expect(title).toBe('Facebook – log in or sign up');
       //expect(title).toBe
       await page.close();
       //await browser.close();

})();


