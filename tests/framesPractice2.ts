import { chromium, Page, Browser, expect, Locator } from "@playwright/test";

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();
    await page.goto('https://www.londonfreelance.org/courses/frames/index.html');

    await page.frameLocator('[name="main"]').locator('h2').innerText().then((text)=>{
        console.log(text);
    });

    //How to get to know how many frames are there in the page
   let allFrames : Locator []= await page.locator('//frame').all();

   console.log("Total number of frames on page is "+allFrames.length);

   

   for(let e of allFrames){
     console.log(await e.getAttribute('src'));
   }
})();