import { test, expect, type Locator, type Page } from '@playwright/test'


test('Multiple pagination test', async ({ page }) => {
  await page.goto(`https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html`)
   while(true){
          let allusercheckbox=await page.locator(`table tbody tr`).filter({hasText: 'john_doe'}).locator(`input[type='checkbox']`).all();
       if(allusercheckbox.length > 0){
        for(let checkbox of allusercheckbox){
            await checkbox.check();
         }
       }
    let nextButton = page.getByRole('button', { name: '›' });
    let condition= await nextButton.isDisabled();
   
      if(condition){
        break;
      }
         
         await nextButton.click();
         //await page.waitForTimeout(2000);
      
     
     
       
   
        }

   
       

});



test(`Single check pagination`, async({page})=>{
    await page.goto(`https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html`);

   while(true){
      const userRow = page.locator('table tbody tr').filter({ hasText: 'naveen' }).first();
      const isAvailable = await userRow.isVisible();
      if(isAvailable){
         await userRow.locator(`input[type='checkbox']`).check();
            break;
      } else {
         const nextButton = page.getByRole('button', { name: '›' });
         const isDisabled = await nextButton.isDisabled();
         if(isDisabled){
            break;
         }
         await nextButton.click();
         await page.waitForTimeout(2000);
        }
   }
});