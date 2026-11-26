import { ChromiumBrowser, chromium, expect, test } from "@playwright/test";



const TOKEN="11b165c6f6a704aa273cffa0f1d38fb52386a43dab7516cf1fe4f37a99198acc";

test('GET - fetch all users', async({request})=>{
                const response=await request.get('https://gorest.co.in/public/v2/users/8527879', {headers: {
               Authorization:`Bearer ${TOKEN}`,
               application: 'application/json'
        },
          
    });
    expect(response.status()).toBe(200);
    console.log(await response.json());
})

test('POST - Post data', async({request})=>{
    const requestBody={
        "name": "John Doe",
        "email": `pwtest${Date.now()}@gmail.com`,
        "gender": "male",   
        "status": "active"
    }
         const response = await request.post('https://gorest.co.in/public/v2/users', {
            headers :{
                Authorization:`Bearer ${TOKEN}`
            },
            data: requestBody
        });
        expect(response.status()).toBe(201);
        console.log(await response.json());
  
})