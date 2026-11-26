

import  {test, expect, Locator, Page} from '@playwright/test'


test('window handle logic', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://www.google.com');

    let links:Locator[]=[
        page.getByRole('link', {name:'About US'}),
        page.getByRole('link', {name:'Contact Us'})
        
    ]

    let chindwinods:Page[] = [];

    for (let link of links) {
     let [popup]= await Promise.all([
        context .waitForEvent('page'),
        link.click()
      ])
       await popup.waitForLoadState();
        chindwinods.push(popup);
        
    }

    for (let child of chindwinods) {
        await child.bringToFront();
        console.log(await child.title());
        await child.close();
    }
})