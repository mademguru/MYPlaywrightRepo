import {chromium, test, expect, Page, Browser} from '@playwright/test';
import { text } from 'stream/consumers';

(async ()=>{
      await chromium.launch({headless:false, channel:'chrome'});
      let browser:Browser=await chromium.launch({headless:false, channel:'chrome'});
      let page:Page=await browser.newPage();
      await page.goto('https://www.freshworks.com/');
      
      await page.getByRole('heading', {name: 'Uncomplicate'}).innerText().then(text=>{
          console.log(text);
      })

      //Note span won't paticipate in role based locators, better to use css/xpath or getByText

      await page.getByText('Freshworks provides').innerText().then(text=>{
          console.log(text);
      });

      await page.getByRole('heading', {name:'UnComplicate', level:2}).innerText().then(text=>{
          console.log(text);
      });
})();