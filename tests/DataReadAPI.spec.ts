import {expect, test} from '@playwright/test';

test('POST - Post data from JSON file', async({request})=>{
    const fs = require('fs');
    const data = fs.readFileSync('tests/UserData.json', 'utf-8');
    const requestBody = JSON.parse(data);
    requestBody.email = `pwtest${Date.now()}@gmail.com`; // Update email to ensure uniqueness
    console.log(requestBody.email);
     const response=await request.post('https://gorest.co.in/public/v2/users', {
        headers:{
            Authorization:`Bearer 11b165c6f6a704aa273cffa0f1d38fb52386a43dab7516cf1fe4f37a99198acc`,
            'Content-Type': 'application/json',
            'accept': 'application/json'
        },
        data: requestBody,
     })
      response.ok() ? console.log('Data posted successfully') : console.log('Failed to post data');
      expect(response.status()).toBe(201);
      console.log(await response.json());
});