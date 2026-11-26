import {chromium, Browser, page, test, expect} from '@playwright/test';

test('Hanlde Mulitple Windows', async()=>{

    let browser = await chromium.launch();

   let context= await browser.newContext();

    let page = await context.newPage();
  let page2=await context.newPage();

  const pageslength=context.pages().length;
  console.log(pageslength);

  //context.pages().forEach(p=>console.log(p));

  
   

     
})