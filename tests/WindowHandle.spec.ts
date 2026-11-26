import {test, expect, type Locator, type Page} from '@playwright/test'

test('handle new window', async ({ browser }) => {
   const context = await browser.newContext();
   const page = await context.newPage();

   await page.goto('https://orangehrm.com');

   const links: Locator[] = [
        page.getByRole('link', {name:'About US'}),
        page.getByRole('link', {name:'Contact Us', exact:true}),
        page.getByRole('link', {name:'Careers'})
   ];
      
    let childwindowpages:Page[]=[];

     for(let link of links){

          let [childwindows]=await Promise.all([
            context.waitForEvent('page'),
            link.click()
          ]);
            await childwindows.waitForLoadState();
            childwindowpages.push(childwindows);
     }
       

     for(let child of childwindowpages){
         await child.waitForLoadState();
         console.log(await child.title());
         await child.close();
         
     }


});