import {test, expect, chromium} from '@playwright/test';


test('Authentication test', async()=>{

    const browser = await chromium.launch();

    const context = await browser.newContext({
        httpCredentials:{
            username: 'admin',
            password: 'admin'
        }

        
    });

    const page = await context.newPage();

    await page.goto('https://theinternet.com/basic_auth');

    let data: string[]=await page.locator('#Countires').allTextContents();

    const expectedOptions=['Option 1', 'Option 2', 'Option 3'];

expect(data).toEqual(expectedOptions);


await page.selectOption('#counties', {label:'Option'})


await page.locator('#counties').selectOption({label:'Option'});

    await page.context().storageState({path: 'storageState.json'});

    await browser.close();




});