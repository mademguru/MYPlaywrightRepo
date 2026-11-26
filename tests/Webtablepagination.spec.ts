import {chromium, expect, test, Locator, Page} from "@playwright/test";




test('pagination with tables - approach 2', async({page})=>{
    await page.goto('https://selectorshub.com/xpath-practice-page/');

    //await page.evaluate(()=>{window.scrollTo(0,1000)});

    while(true){
          const indiaCheckboxes = page.locator(`//tr[td[normalize-space()='India']]//input[@type='checkbox']`);
          const indiaCount = await indiaCheckboxes.count();

          for (let i = 0; i < indiaCount; i++) {
            const checkbox = indiaCheckboxes.nth(i);
            if (!(await checkbox.isChecked())) {
              await checkbox.check();
            }
          }

          const nextbtn = page.getByRole('link', {name:'Next'});
          await nextbtn.waitFor({state:'visible'});

          const nextParentClass = await nextbtn.locator('xpath=ancestor::li[1]').getAttribute('class');
          const isNextDisabled = (nextParentClass ?? '').includes('disabled');

          if (isNextDisabled) {
            console.log(`pagination ended`);
            break;
          }

          await nextbtn.click();
    }
   // await page.pause();

})