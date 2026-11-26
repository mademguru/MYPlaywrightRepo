import {Browser, chromium, expect, Page, Locator} from '@playwright/test';
import { get } from 'node:http';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const context = await browser.newContext();
    const page: Page = await context.newPage(); 
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable.html');


    //xpath
    //await page.locator(`//td[text()='Kevin.Mathews']/following-sibling::td[3]`);

    //css
    //await page.locator(`tr:has(td:text-is('Kevin.Mathews')) td:nth-child(4)`);
    //locator(`tr:has(td:text('joe.Root'))`).locator('td').nth(4)

  //  await page.locator(`tr:has(td:text('joe.Root'))`).locator('td').nth(4).getAttribute('data-title').then((attributedata)=>{
   //     console.log(attributedata);
   // });

    //await page.locator(`tr:has(td:text('joe.Root'))`).locator('td').nth(0).clear();
   // await selectUser(page, 'Kevin.Mathews');

    //await selectUser(page, 'John.Smith');
    //to get headers
    //await page.locator(`h1:text('Employee Management')`);

    //cricbuzz
    ////a[@title='Glenn Maxwell']/ancestor::td/following-sibling::td//span/span

    await selectUserWithCSS(page, 'John.Smith');

    //get column text data
   // await page.locator(`//td[text()='John.Smith']/following-sibling::td`).allInnerTexts().then((text)=>{
   //     console.log(text);  
   // })

   await getColumnData(page, 'John.Smith').then((text)=>{
        console.log(text);  
    });

   let userdd: string []= await getColumnData(page, 'Kevin.Mathews');
   console.log(userdd);

})();

async function selectUser(page:Page, user:string): Promise<void> {
    await page.locator(`//td[text()='${user}']/preceding-sibling::td/input[@type='checkbox']`).check();

}

async function selectUserWithCSS(page:Page, user:string): Promise<void> {
    await page.locator(`tr:has(td:text('${user}'))`).locator('td').nth(0).click();
}

async function getColumnData(page:Page, user:string): Promise<string[]> {
    return await page.locator(`//td[text()='${user}']/following-sibling::td`).allInnerTexts();
}

//write diff b/w page.$ and page.locator
//page.$ is used to find a single element on the page and returns a promise 
// that resolves to an ElementHandle object representing the first matching element. 
// If no elements match the selector,
//  it resolves to null. It is a one-time query and does not automatically
//  update if the DOM changes.

//page.locator is used to find one or more elements on the page and returns a Locator object.
// The Locator object provides methods to interact with the matched elements and can handle multiple elements. 
// It automatically updates if the DOM changes, making it more suitable for dynamic content.

type User = {
    name: string;
    email: string;  
    role: string;
    status: string;
}       

//diff b/w type and interface
//1. Type can be used to define primitive types, union types, intersection types, and more complex types, while interface is primarily used to define the shape of an object.
//2. Type aliases cannot be reopened to add new properties, while interfaces can be extended and implemented by other interfaces or classes.
//3. Type aliases can use mapped types and conditional types, while interfaces do not have these capabilities.
//4. Type aliases are more flexible and can represent a wider range of types, while interfaces are more focused on defining object shapes and contracts.

    