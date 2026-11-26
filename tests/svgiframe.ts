import { chromium, Browser, BrowserContext, Page, expect, Locator, FrameLocator } from "@playwright/test";    

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const context: BrowserContext = await browser.newContext();
    const page: Page = await context.newPage();
    await page.goto('https://petdiseasealerts.org/forecast-map#/', {waitUntil:"load"});

    await page.waitForTimeout(5000);

    const frameLoc: FrameLocator=page.frameLocator(`iframe[id*='map-instance']`);
    const allStates: Locator[]=await frameLoc.locator(`//*[name()='svg']//*[name()='g']/*[name()='g' and @class='region']`).all();

    //Note framelocator won't work with xpath always use css selector 
    // for locating the elements inside the iframe and then use that css selector 
    // with frameLocator to locate the element inside the iframe

    console.log('Total number of regions are '+allStates.length);

    for(let ele of allStates){
       let box= await ele.boundingBox();
       if(box){
        page.mouse.move(box.x+box.width/2, box.y+box.height/2);//middle or centre of the element
       }
       // await ele.hover();
         await page.waitForTimeout(1000);
        console.log(await ele.getAttribute('id'));
        await page.waitForTimeout(2000);
    }

})();