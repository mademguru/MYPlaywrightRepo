//with test() block.


import {test, expect} from '@playwright/test';

test(`Google search page`, async({page})=>{
 await page.goto('https://www.google.com');
let title: String= await page.title();
console.log(` Page Title is ${title}`);
expect(title).toBe(`Google`);
});


test(`naveen automation labs page test`, async({page})=>{
    await page.goto('https://naveenautomationlabs.com/');
    let title: String= await page.title();
    console.log(` Page Title is ${title}`);
    expect(title).toBe(`Naveen AutomationLabs`);
})


//using core api without test() block.





