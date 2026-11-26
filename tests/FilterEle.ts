import { chromium, Page, expect, Browser, Locator } from "@playwright/test";

(async()=>{
   const browser: Browser = await chromium.launch({headless:false, channel:'chromium'});

  const page:Page= await browser.newPage();


  //Usercase:1
  //await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

  //get all footers---16
  //caputure all the footer where we have Privacy Policy

  //let allfooterelements: Locator=await page.locator('footer a');
     // allfooterelements.filter({hasText:'Privacy Policy', visible:true}).click();


     //Usercase:2

     //await page.goto('https://google.com');

     //await page.locator(`[name='q']`).fill('selenium testing java')

     //await page.waitForTimeout(3000);

     //await page.locator(`ul[role='listbox'] li div[role='option']`).filter({hasText:'websites'}).click();


     //usercase:3

    // await page.goto('https://www.flipkart.com/');

    // await page.locator(`input[title='Search for products, brands and more']`).first().fill('iphone 14 pro max');

   // await page.getByPlaceholder('search for products, brands and more').first().fill('macbook');

    //await page.locator('.ZBdLcw.uOWdgt').filter({hasText:'air m3'}).click();

    //usercase: 4

    await page.goto('https://www.amazon.in/');

    await page.locator(`input#twotabsearchtextbox`).first().fill('macbook');

    await page.locator('div[role="button"]').filter({hasText:'pro m5'}).click();



})();