import  {test, expect} from '@playwright/test'


test('DatePicker should select a date', async ({ page }) => {
    await page.goto('https://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html');

    await page.locator(`#datepicker`).click();

    

     while(true){
        let month = await page.locator(`.ui-datepicker-month`).textContent();
        let year = await page.locator(`.ui-datepicker-year`).textContent();
        let currentDate = `${month} ${year}`;

     console.log(currentDate);

     let ExpectedDate= "November 2029";

     console.log(currentDate===ExpectedDate);

     if(currentDate?.trim()===ExpectedDate?.trim()){
           await page.getByRole('link', { name: '21' , exact: true}).click();
           break;
     }
     else{
          // Logic to navigate to the expected month
          
             //await page.waitForLoadState('networkidle');
             //await page.waitForTimeout(3000); // Wait for a short time before clicking next
              await page.locator(`.ui-datepicker-next`).click();
              month = await page.locator(`.ui-datepicker-month`).textContent();
              year = await page.locator(`.ui-datepicker-year`).textContent();
              currentDate = `${month} ${year}`;
               // Wait for the calendar to update after clicking next
     }
    
  }
  await page.pause();
  
});