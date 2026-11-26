import {chromium, Browser, Page, Locator, expect} from '@playwright/test';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/ui/dropdowns.html');

    await page.locator(`//span[text()="Choose your preferred programming language"]`).click();

    await page.getByText('Python').click();
    
    await page.waitForTimeout(2000);

    await page.locator(`//span[text()="Choose your preferred web framework"]`).click();

    await page.getByText('Next.js').click();

    await DropdownSelection(page, 'Select your database preference', 'Redis');
})();


async function DropdownSelection( page: Page, dropdownlabel: string, value: string):Promise<void>{
    await page.locator(`//span[text()='${dropdownlabel}']`).click();
    await page.getByText(`${value}`, {exact: true}).click();
}