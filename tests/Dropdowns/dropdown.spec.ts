import {Browser, chromium, Page} from '@playwright/test';

(async ()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();
    await page.goto('https://seleniumpractise.blogspot.com/2019/01/dropdown-demo-for-selenium.html');

    const result: string[] = [];

    //const options = await page.locator('select#tools').selectOption({ value: '' });
    const allOptions = await page.locator('select#tools option').allTextContents();
    await page.locator('select#tools').selectOption({ label: 'Docker' });
    allOptions.forEach((data: string) => {
        console.log(data);
        //add this data to array
        result.push(data);
    });
    let newresult:string[]=result;

     let expectresult:string[]= result.sort();

        if(JSON.stringify(newresult)===JSON.stringify(expectresult)){       
            console.log('Dropdown values are in sorted order');
        } else {
            console.log('Dropdown values are not in sorted order');
        }
        //what will happen with JSON.stringify
                //      //JSON.stringify will convert the array into a string format, 
                // which allows us to compare the contents of the arrays as strings.
                //  This is necessary because directly comparing two arrays 
                // in JavaScript (using ===) checks for reference equality, meaning
                //  it checks if both variables point to the same array in memory, 
                // rather than comparing their contents. By converting both arrays 
                // to strings, we can effectively compare their contents regardless 
                // of their memory references.



        
    



})();




