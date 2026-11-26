import { chromium, Page, Browser, expect } from "@playwright/test";

(async()=>{
    const browser: Browser = await chromium.launch({headless:false, channel:'chromium'});

    const page:Page= await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/ui/selectdropdowns.html');

    await page.locator('select#timezone').selectOption({label:'Pacific Standard Time (PST)'});

    let data: string []=await page.locator('select#timezone').allInnerTexts();

    let dataoriginal:string []=[];

    data.forEach((e)=>{
        dataoriginal.push(e.trim());
    });

    data.sort();

    console.log(`Sorted data is ${data}`);
    console.log(`===============`);
    console.log(`Original data is ${dataoriginal}`);
    

    JSON.stringify(dataoriginal)===JSON.stringify(data)? console.log('Data is same') : console.log('Data is different');
  

})();