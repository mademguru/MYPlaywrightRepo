


import { test as basetest } from '@playwright/test';
import { Loginpage } from './Loginpage.ts';
import { HomePage } from './HomePage.ts';

type mypages = {
    loginpage:Loginpage;
    homepage:HomePage;
}




export let test=basetest.extend<mypages>({
    loginpage:async ({page}, use)=>{
        await use(new Loginpage(page));
    },
    homepage:async ({page}, use)=>{
        await use(new HomePage(page));
    }
});

export let expect = (await import('@playwright/test')).expect;
