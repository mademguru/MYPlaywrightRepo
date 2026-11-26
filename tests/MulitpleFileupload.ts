import {chromium, Page, Browser, expect, Locator, request} from '@playwright/test';

(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const page: Page = await browser.newPage();
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

    await page.locator('#filesToUpload').setInputFiles([{
        name: 'testfile.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('This is a test file for Playwright file upload.')
    },
    {
        name: 'testfile2.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('This is another test file for Playwright multiple file upload.')
    }]      
    );


})();