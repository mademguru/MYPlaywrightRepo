
import {test, expect} from '@playwright/test';
import userData from '../testdata.json' with { type: 'json' };W

test('userdata from json file', async({page})=>{
    await page.goto("https://theinternet.com/basic_auth");

    console.log(userData.username);
    console.log(userData.address.zip);

    //await page.locator('#username').fill(userData.address.street);
})