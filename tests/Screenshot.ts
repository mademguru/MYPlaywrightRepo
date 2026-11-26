import {Page, ChromiumBrowserContext, chromium, Locator} from "playwright";


function getTimestamp(basePath: string): string {
     const timestamp = new Date().toISOString()
        .replace(/[:.]/g, '-')
        .replace('T', '_')
        .slice(0, -5); // Removes milliseconds and Z
    
    const parts = basePath.split('.');
    const extension = parts.pop();
    return `${parts.join('.')}_${timestamp}.${extension}`;// Returns a filename like 'screenshot_2024-06-01_12-00-00.png'
}
(async ()=>{
    const browser: ChromiumBrowserContext = await chromium.launchPersistentContext('./myUserDataDir', {headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();
    await page.goto('https://www.amazon.in/');

    await page.screenshot({path: getTimestamp('screenshot.png'), fullPage: true});

    await page.screenshot({path: getTimestamp('screenshot.png'), fullPage: false});

    await page.screenshot({path: getTimestamp('screenshot.png'), fullPage: true});

    await page.screenshot({path: getTimestamp('screenshot.png'),
        clip: { x: 0, y: 0, width: 800, height: 600 }});
    await browser.close();

    await page.screenshot({path: getTimestamp('screenshot.png')});

    //elemeent screenshot

    const logo:Locator=await page.getByAltText('OrangeHRm').first();
     await logo.screenshot({path:getTimestamp('./Screenshot/logo.png')});


     const form:Locator= await page.locator('#Form_getForm');
     form.screenshot({path:'./Screenshot/form.png'});

     //change the format of the screenshot or quality of the screenshot
        //want to save in jpeg format

    await page.screenshot({
        path:'./Screenshot/test.jpg', 
        type:'jpeg',
        quality: 80, 
        fullPage:true});

   //capture screensot and use as buffer - no need to save
   let ImageBuffer:Buffer=await page.screenshot();
   

   await page.screenshot({path:'file.png', fullPage:true});

   

})();