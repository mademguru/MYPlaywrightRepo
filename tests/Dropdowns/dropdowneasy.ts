import { expect } from '@playwright/test';
import  {chromium, Browser, Page, Locator, BrowserContext} from 'playwright';       

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const context: BrowserContext = await browser.newContext();
    const page: Page = await context.newPage();

    await page.goto('https://www.facebook.com/r.php?entry_point=login');

    let dayDropdown: Locator = page.locator('#day');
    let monthDropdown: Locator = page.locator('#month');
    let yearDropdown: Locator = page.locator('#year');

      //select by index
        await dayDropdown.selectOption({ index: 14 });
        await monthDropdown.selectOption({ index: 4 });
        await yearDropdown.selectOption({ index: 30 });

        await page.waitForTimeout(2000);

    //select by label
       await dayDropdown.selectOption({ label: '25' });
       await monthDropdown.selectOption({ label: 'May' });
       await yearDropdown.selectOption({ label: '1999' });

         await page.waitForTimeout(2000);

    //select by value
     await dayDropdown.selectOption({ value: '15' });
     await monthDropdown.selectOption({ value: '5' });
     await yearDropdown.selectOption({ value: '1990' });

         await page.waitForTimeout(2000);

         await selectDropdownByValue(dayDropdown, '10');
         await selectDropdownByValue(monthDropdown, '6');
         await selectDropdownByValue(yearDropdown, '1985'); 


})();

async function selectDropdownByValue(locator:Locator, value: string): Promise<void>{
    await locator.selectOption({ value });
    const selectedValue: string = await locator.inputValue();
    expect(selectedValue).toBe(value);
    
}

async function selectDropdownByLabel(locator:Locator, labelvalue: string): Promise<void>{
    await locator.selectOption({ label: labelvalue });
    const value: string=await locator.inputValue();
    expect(value).toBeDefined();
}

async function selectDropdownByIndex(locator:Locator, indexvalue: number): Promise<void>{
   await locator.selectOption({ index: indexvalue });
   const value: string=await locator.inputValue();
    expect(value).toBeDefined();
}  

async function selectDropdownByIndex(locator:Locator, indexvalue: number): Promise<void>{
   await locator.selectOption({ index: indexvalue });
   const value: string=await locator.inputValue();
    expect(value).toBeDefined();
}  
