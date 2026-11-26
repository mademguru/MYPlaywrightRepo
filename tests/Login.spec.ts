import {myTestData, expect} from './testDatafixture.ts';


myTestData('Login into applicatin', async({page, loginData})=>{
    expect(loginData.username).toBe('admin');
    expect(loginData.password).toBe('admin123');
    console.log(loginData.username, process.env.USERNAME!);
    console.log(loginData.password, process.env.PASSWORD!);

    console.log(process.env.APP_USERNAME);
    console.log(process.env.APP_PASSWORD);
})