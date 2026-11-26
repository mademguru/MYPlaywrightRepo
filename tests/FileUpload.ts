import {chromium, Page, Browser, expect, request} from '@playwright/test';

(async()=>{
        let browser:Browser=await chromium.launch({headless:false, channel:'chromium'});
         await browser.newContext({
            httpCredentials:{
                username:'admin',
                password:'admin'
            }});

            const page: Page = await browser.newPage();
           // await page.goto('https://the-internet.herokuapp.com/upload');  
            //await page.locator('input#file-upload').setInputFiles('C:\\Users\\MMohanRed\\OneDrive - CBRE, Inc\\Documents\\Jan_PlayWright2026\\tests\\testfile.txt');
            //await page.locator('input#file-submit').click();
            //await expect(page.locator('h3')).toHaveText('File Uploaded!'); 


            await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

            await page.locator('input#filesToUpload').setInputFiles([
                'C:\\Users\\MMohanRed\\OneDrive - CBRE, Inc\\Documents\\Jan_PlayWright2026\\tests\\testfile.txt',
                'C:\\Users\\MMohanRed\\OneDrive - CBRE, Inc\\Documents\\Jan_PlayWright2026\\tests\\testfile2.txt'
            ]); 

            let uploadfileslist: string[] = [
                'C:\\Users\\MMohanRed\\OneDrive - CBRE, Inc\\Documents\\Jan_PlayWright2026\\tests\\testfile.txt',
                'C:\\Users\\MMohanRed\\OneDrive - CBRE, Inc\\Documents\\Jan_PlayWright2026\\tests\\testfile2.txt'
            ];

            await page.locator('input#filesToUpload').setInputFiles(uploadfileslist);


         })();

         
