import { Page, BrowserContext, chromium } from "playwright";

(async ()=>{
    const browser: BrowserContext = await chromium.launchPersistentContext('./myUserDataDir', {headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();
    await page.goto('https://www.amazon.in/');

    await page.evaluate(()=> window.scrollBy(0, document.body.scrollHeight));

    //scroll to the top of the page

    await page.evaluate(()=> window.scrollBy(0, -document.body.scrollHeight));

    await browser.close();

    // const num=12345; print the middle number
    // const numStr=num.toString();
    // const middleIndex=Math.floor(numStr.length/2);
    // console.log(numStr[middleIndex]);    

   //wait functions types
      await page.waitForEvent('load'); //wait for the page to load
      await page.waitForSelector('#someElement');
      await page.waitForTimeout(5000); //wait for 5 seconds
    
      //what are diff types of waits in playwright
      //1. waitForEvent: waits for a specific event to occur, such as 'load', 'domcontentloaded', etc.
      //2. waitForSelector: waits for a specific element to appear in the DOM.
      //3. waitForTimeout: waits for a specified amount of time (in milliseconds).
      //4. waitForFunction: waits for a custom function to return true.
      //5. waitForNavigation: waits for a navigation event to occur, such as page load or URL change.   

})();