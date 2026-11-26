import { Browser, test, Page, chromium } from "@playwright/test";

(async()=>{
    let browser:Browser=await chromium.launch({headless:false, channel:'chrome'});
    await browser.newContext();
    let page:Page=await browser.newPage();
    await page.goto('https://classic.freecrm.com/register/');

    //diff b/w textcontent vs innertext
    //textcontent: hidden elements also fetched
    //innertext: hidden elements not fetched

    await page.getByRole('heading', { name: 'Register Account', exact: true }).textContent().then((text)=>{
        console.log(text);
    });
     //this will fetch text or hidden elements text also 

    await page.getByRole('heading', { name: 'Register Account', exact: true }).innerText().then((text)=>{
        console.log(text);
    }); //this will not fetch hidden elements text and fetch only visible text

    await page.locator('#input-firstname').innerHTML().then((text)=>{
        console.log(text);
    }   ); //this will fetch the inner html of the element
   


})();