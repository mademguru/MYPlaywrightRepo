import {Browser, chromium, Locator, Page, expect} from '@playwright/test';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const context = await browser.newContext();
    const page: Page = await context.newPage();

    await page.goto(`https://naveenautomationlabs.com/opencart/ui/webtable.html`);

    let checkList: Locator [] = await page.locator(`//tr/td/input[contains(@id,'ohrmList')]`).all();

    for(let e of checkList){
        await e.click();
        await page.waitForTimeout(1000);
    }
})();

    //write function to count of repeated count of characters in gurutesting
    function countTCharacters(str: string): number {
        return [...str].filter(char => char === 't').length;
    }

    console.log(countTCharacters("gurutesting"));


    //1,2,30,5,0,9,0 keep zeros to right
    function moveZerosToRight(arr: number[]): number[] {
        let nonZeroIndex = 0;
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] !== 0) {
                [arr[nonZeroIndex], arr[i]] = [arr[i], arr[nonZeroIndex]];
                nonZeroIndex++;
            }
        }
        return arr;
    }

    console.log(moveZerosToRight([1, 2, 30, 5, 0, 9, 0]));  


    //1,2,30,5,0,9,0 keep zeros to left
    function moveZerosToLeft(arr: number[]): number[] {
        let nonZeroIndex = arr.length - 1;
        for (let i = arr.length - 1; i >= 0; i--) {
            if (arr[i] !== 0) {
                [arr[nonZeroIndex], arr[i]] = [arr[i], arr[nonZeroIndex]];
                nonZeroIndex--;
            }
        }
        return arr;
    }

    console.log(moveZerosToLeft([1, 2, 30, 5, 0, 9, 0]));
