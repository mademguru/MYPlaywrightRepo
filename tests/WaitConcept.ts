import { ChromiumBrowser, chromium, Page, Locator } from "playwright";

(async()=>{
    const browser:ChromiumBrowser  =await chromium.launch({headless:false, channel:'chromium'});
    const page:Page = await browser.newPage();
    page.setDefaultTimeout(5000);
    await page.goto('https://www.naveenautomationlabs.com/');

    const acceptCookiesButton: Locator = await page.getByRole('button', {name:'Accept All Cookies'});

    acceptCookiesButton.waitFor({ state: 'visible', timeout: 5000 }).then(async () => {
        await acceptCookiesButton.click();
    });

    await page.waitForLoadState('networkidle');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('load');
    await page.waitForLoadState();

    await page.waitForTimeout(2000);

    await page.waitForSelector("//a[contains(text(),'Contact Us')]", { state: 'visible', timeout: 5000 });

    await page.waitForEvent('popup');
    await page.waitForFunction(()=>{

    });

    //pw follow sequence order of
    //DOm loaded
    //visible on the age
    //load state
    //enable & clickable
    
    await page.waitForRequest('https://www.naveenautomationlabs.com/contact-us/');
    await page.waitForResponse('https://www.naveenautomationlabs.com/contact-us/');

    await page.waitForFunction(()=>{});
    await page.waitForEvent('popup');
    await page.waitForRequest('https://www.naveenautomationlabs.com/contact-us/');
    await page.waitForResponse('https://www.naveenautomationlabs.com/contact-us/');
    await page.waitForSelector("//a[contains(text(),'Contact Us')]", { state: 'visible', timeout: 5000 }).then(async (contactUsLink) => {
        await contactUsLink.click();

        page.waitForLoadState('networkidle');//wait for load state is used for waiting
        // for the page to load completely before performing any actions on it.
        //   It ensures that all network requests have finished and the page is fully rendered before proceeding with the next steps in the test script.
    });
    await page.waitForTimeout(2000);
    await page.waitForLoadState('networkidle');    
  

})();