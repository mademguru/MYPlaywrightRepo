
import {Browser, chromium, expect, Page, Locator} from '@playwright/test';
import { CLIENT_RENEG_WINDOW } from 'node:tls';

(async()=>{

    let browser:Browser=await chromium.launch(
    {
        headless:false,
        channel:'chrome'
    });
    let page:Page=await browser.newPage();
    // page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    // //find the element using locator and perform actions
    // // page.locator(`#input-email`).fill('gurureddy@gmail.com');
    // // page.locator(`#input-password`).fill('Explore@2022');
    // // page.locator(`//input[@value='Login']`).click();


    // //find the element using css
    // let emailiid: Locator =page.locator('#input-email');
    // let passwordid: Locator=page.locator('#input-password');
    // let loginbutton: Locator=page.locator(`//input[@value='Login']`);

    // //perform action using waits
    // await emailiid.fill('gurureddy@gmail.com');
    // await passwordid.fill('Explore@2022');
    // await loginbutton.click();


    // await page.getByText('My Account').first().textContent().then((text)=>{
    //     console.log(text);
    // })

    // await browser.close();

    // //6 elements --same text: My Account : 3rd:2
    // await page.locator('text=My Account').nth(2).textContent().then((text)=>{
    //     console.log(text);
    // });

    // //xpath approach
    // await page.locator(`//h2[text()='My Account']`).textContent().then((text)=>{
    //     console.log(text);
    // });

 //user element using placeholder
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByPlaceholder('First Name').highlight();
    await page.getByPlaceholder('First Name').fill('Mohan');
    await page.getByPlaceholder('Telephone').highlight();
    await page.getByPlaceholder('Telephone').fill('9876543210');

    //enter value with delay character by character real usage- search product
    await page.getByPlaceholder('E-Mail').pressSequentially('gurumohanreddy@gmail.com', {delay:500});

    await page.getByRole('radio', {name:'Yes'}).click();

    console.log(await page.getByRole('heading',{name:'Register Account'}).textContent());

    await page.getByRole('link', {name:'About Us'}).click();

    //when we don't have label please avoid using getByRole approach

    await page.getByPlaceholder('E-Mail').fill('testing');



})();


