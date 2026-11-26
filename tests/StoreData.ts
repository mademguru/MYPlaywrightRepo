import { chromium, Page, Browser, BrowserContext } from "@playwright/test";

import * as fs from 'fs';

(async () => {
    const browser: Browser = await chromium.launch({ headless: false, channel: 'chromium' });

    try {
        const context: BrowserContext = await browser.newContext();
        const page: Page = await context.newPage();
        await page.goto('https://selectorshub.com/shadow-dom-in-iframe/', { waitUntil: 'load' });

        

        
const linksRef: string[] = await page.$$eval('a', anchors =>
  anchors.map(a => a.href).filter(Boolean)
);


        fs.writeFileSync('linksdata.txt', linksRef.join('\n'));
        console.log(`Saved ${linksRef.length} links to linksdata.txt`);
    } finally {
        await browser.close();
    }
})();