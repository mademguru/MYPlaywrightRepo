
import {Browser, Locator, Page, chromium, expect} from '@playwright/test';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const context = await browser.newContext();
    const page: Page = await context.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    await page.locator('a.list-group-item').allInnerTexts().then((text)=>
    console.log(text));

    //or

        console.log('==============================');
    const alllinks: string[] = await page.locator('a.list-group-item').allInnerTexts();

    console.log(alllinks.length);
    console.log(alllinks);

    console.log('============');

for(let e of alllinks){
    console.log(e);
    if(e=== 'Forgotten Password'){
        await page.getByText(e).first().click();
        break;  
    }

    console.log('index based loop');
    
}

  for(let e=0;e<alllinks.length;e++){
    console.log(alllinks[e]);   
  }
  //footers 

  const footerLinks: string[] = await page.locator('footer a').allInnerTexts();
  console.log(footerLinks.length);
  console.log(footerLinks);


  for(let e of footerLinks){
    console.log(e);
  } 

console.log('-----------------');
  const footerElements: Locator[] = await page.locator('footer a').all();

  console.log(footerElements.length);

    let footele= [];
  for(let e of footerElements){
    console.log(await e.getAttribute('href'));
    footele.push(await e.getAttribute('href'));
  }
  
  console.log(`Footer Elements are `+footele);




})();

