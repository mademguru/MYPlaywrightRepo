import  {Browser, BrowserContext, chromium, Locator, Page} from 'playwright';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const context: BrowserContext = await browser.newContext();
    const page: Page = await context.newPage(); 

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    let alllinks: Locator[]=await page.locator('a').all();

    let footerlinks=[];

    for(let e of alllinks){
       // console.log(await e.getAttribute('href'));
       footerlinks.push(await e.getAttribute('href'));
    }
})();