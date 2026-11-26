import {Browser, chromium, Page, expect} from '@playwright/test';

(async()=>{
    let browser:Browser=await chromium.launch({headless:false, channel:'chrome'});
    let page:Page=await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    
    await page.getByRole('textbox',{name:'* First Name'}).fill('Mohan');
    await page.getByRole('textbox',{name:'* Last Name'}).fill('Reddi');

    //Note: For textbox should have <label or aria-label> attribute

    await page.getByRole('radio', {name:'Yes'}).click();

    //await page.getByRole('checkbox').click();avoid it there is no role
  
    
    await page.locator(`input[name='agree']`).click();

    await page.getByRole('button', {name:'Continue'}).click();

    //await page.getByRole('link', {name:'Forgotten Password'}).click();

    await page.getByRole('heading', {name:'Register Account'}).innerText().then(text=>{
        console.log(text);
    })

    //What is diff b/w textcontent and innertext
    //textcontent will fetch the hidden and visible text
    //innertext will fetch only the visible text
    

    await browser.close();


})();