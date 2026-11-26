import {expect, test} from '@playwright/test';

const baseURL = 'https://gorest.co.in/public/v2/users'; 
const TOKEN="11b165c6f6a704aa273cffa0f1d38fb52386a43dab7516cf1fe4f37a99198acc";
const headers={
        "Authorization": `Bearer ${TOKEN}`,
        'Content-Type': 'application/json',
        'accept': 'application/json'
    }; 
    const requestBody={
        "name": "John Doe",
        "email": `pwtest${Date.now()}@gmail.com`,
        "gender": "male",   
        "status": "active"
    }
       

    test('GET - fetch all users', async({request})=>{
          const response=await request.get(baseURL, {headers});
          expect(response.status()).toBe(200);
          console.log(await response.json());
    });


    

    test('POST - Post data', async({request})=>{
        const response = await request.post(baseURL, {
            headers,
            data: requestBody
        });
        expect(response.status()).toBe(201);
        console.log(await response.json());
    });


    test('UPDATE - Update a user', async({request})=>{ 
        
        const userId = 8527879; // Replace with the actual user ID you want to update
        const updateRequestBody = {
            "name": "John Doe Updated",
            "email": `pwtest${Date.now()}@gmail.com`,
            "gender": "male",
            "status": "active"
        };

        const response = await request.put(`${baseURL}/${userId}`, {
            headers,
            data: updateRequestBody
        });
        expect(response.status()).toBe(200);
        console.log(await response.json());
    });

    


