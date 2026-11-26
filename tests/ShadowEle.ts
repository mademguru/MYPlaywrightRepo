import {chromium, Page, Browser, expect, Locator, BrowserContext} from "@playwright/test";

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const context: BrowserContext = await browser.newContext();
    const page: Page = await context.newPage();
    await page.goto('https://selectorshub.com/iframe-in-shadow-dom/', {waitUntil:"load"}); 

    await page.locator('#pizza').fill('veg pizza');


})();



let a=10;
let b=20;

let c= a++ + ++b -a--; //10 +1+20 -11=20

console.log(c); //20
console.log(a); //10
console.log(b); //21


let d = c + a + b;
console.log(d); //51    
