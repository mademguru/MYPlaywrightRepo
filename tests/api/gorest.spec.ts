import {test, expect} from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const testData = JSON.parse(fs.readFileSync(path.join(__dirname, './testdata.json'), 'utf-8'));

test('GET - Fetch user data from API', async({request})=>{
    const response=await request.get('https://gorest.co.in/public/v2/users', {
        headers:{
            Authorization:`Bearer 11b165c6f6a704aa273cffa0f1d38fb52386a43dab7516cf1fe4f37a99198acc`,
            'Content-Type': 'application/json',
            'accept': 'application/json'    
        },  

    });
    expect(response.status()).toBe(200);
});


function getTestData() {
    return testData;
}

test('POST - Post data from JSON file', async({request})=>{
    const userData = getTestData();
    const response=await request.post('https://gorest.co.in/public/v2/users', {
        headers:{
            Authorization:`Bearer 11b165c6f6a704aa273cffa0f1d38fb52386a43dab7516cf1fe4f37a99198acc`,
            'Content-Type': 'application/json',
            'accept': 'application/json'    
        },
        data: userData
    });
    expect(response.status()).toBe(201);
});


test('PUT - update user data from JSON file', async({request})=>{
    const response=await request.put('https://gorest.co.in/public/v2/users/USER_ID', {
        headers:{
            Authorization:`Bearer 11b165c6f6a704aa273cffa0f1d38fb52386a43dab7516cf1fe4f37a99198acc`,
            'Content-Type': 'application/json',
            'accept': 'application/json'    
        },
        data: {
            name: 'John Doe',
            email: 'john.doe@example.com',
            gender: 'male',
            status: 'active'
        }
    });
    console.log(response.status());
    // expect(response.status()).toBe(200);
});


test('GET - Fetch user data by ID from API', async({request})=>{
    const response= await request.get('https://gorest.co.in/public/v2/users/USER_ID', {
        headers:{
            Authorization:`Bearer 11b165c6f6a704aa273cffa0f1d38fb52386a43dab7516cf1fe4f37a99198acc`,
            'content-type': 'application/json',
            'accept': 'application/json'        
        }
    });
    expect(response.status()).toBe(200);
});