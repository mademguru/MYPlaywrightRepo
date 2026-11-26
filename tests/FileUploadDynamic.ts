import  {chromium, Browser, Page, expect, Locator, request} from '@playwright/test';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();
    await page.goto('https://the-internet.herokuapp.com/upload');

    //await page.waitFor

    await page.locator('#file-upload').setInputFiles([{
        name: 'file1.jpeg',
        mimeType: 'image/jpeg',
        buffer: Buffer.from('This is the content of file1.jpeg')
    }])
})();

//list of waits in playwright
//1. page.waitForTimeout(2000); // Wait for 2 seconds
//2. page.waitForSelector('selector'); // Wait for an element to appear in the DOM
//3. page.waitForLoadState('load'); // Wait for the page to load completely
//4. page.waitForResponse('url'); // Wait for a specific network response
//5. page.waitForEvent('event'); // Wait for a specific event to occur
//6. page.waitForFunction('function'); // Wait for a specific function to return true
//7. page.waitforRequest('url'); // Wait for a specific network request to be made
//8. page.waitForNavigation(); // Wait for a navigation to occur
//9. page.waitForTimeout(2000); // Wait for 2 seconds to observe the action

//await wait for promise to resolve or reject before moving on to the next line of code.
//  It is used to handle asynchronous operations in a more readable and maintainable way.

//let var const
//let and var differences:  
//1. Scope: var is function-scoped, while let is block-scoped.
//2. Hoisting: var declarations are hoisted to the top of their scope and initialized with undefined, while let declarations are hoisted but not initialized.
//3. Re-declaration: var allows re-declaration of the same variable within the same scope, while let does not allow re-declaration within the same scope.
//4. Temporal Dead Zone: let has a temporal dead zone, which means that it cannot be accessed before it is declared, while var can be accessed before it is declared (but will be undefined).

//diff b/w nothing and undefined
//1. Nothing: It is a concept that represents the absence of any value or object. It is not a data type in JavaScript and cannot be assigned to a variable.
//2. Undefined: It is a primitive data type in JavaScript that represents the absence of a value. A variable that has been declared but not assigned a value will have the value undefined. Additionally, if a function does not return a value, it will return undefined by default.

//hoisting examples for let var const
//1. var hoisting example   
//console.log(x); // Output: undefined
//var x = 5;    
//2. let hoisting example
//console.log(y); // ReferenceError: Cannot access 'y' before initialization
//let y = 10;    
//3. const hoisting example
//console.log(z); // ReferenceError: Cannot access 'z' before initialization
//const z = 15;