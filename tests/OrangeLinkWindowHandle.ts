import { Browser, Page, Locator, chromium } from "playwright";

(async()=>{
    const browser:Browser=await chromium.launch({headless:false, channel:'chromium'});

    const page:Page=await browser.newPage();

    await page.goto('https://orangehrm.com/orangehrm-30-day-trial/');

    

    //create our own event listener for accept cookies

     page.on('dialog', async(dialog)=>{

        if(dialog.type()==='alert' && dialog.message().includes('cookies')){
            await dialog.accept();
            console.log('Cookies accepted successfully');
        }   
        else if(dialog.type()==='alert' && dialog.message().includes('privacy')){
            await dialog.accept();
            console.log('Privacy policy accepted successfully');
        }   
     });

     page.on('popup', async()=>{
         let acceptCookies:Locator = page.locator(`//button[contains(text(),'Accept Cookies')]`);
         if(await acceptCookies.isVisible()){
             await acceptCookies.click();
         }  
     });


    const [linkedInPage, facebookPage, twitterPage, youtubePage] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator(`//a[contains(@href,'LinkedIn')]`).click(), //wait for new page/tab
        page.waitForEvent('popup'),
        page.locator(`//a[contains(@href,'Facebook')]`).click(),
    
        page.waitForEvent('popup'),
        page.locator(`//a[contains(@href,'Twitter')]`).click(),
        page.waitForEvent('popup'), 
        page.locator(`//a[contains(@href,'YouTube')]`).click()    

    ]);

    await page.waitForLoadState();
    console.log(`LinkedIn page title `+await linkedInPage.title());
  //  console.log(`Facebook page title `+await facebookPage.title());
    console.log(`Twitter page title `+await twitterPage.title());
  //  console.log(`YouTube page title `+await youtubePage.title());

    
})