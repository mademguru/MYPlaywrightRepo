import {test as Mytest, expect} from '@playwright/test'
import { Loginpage } from './Loginpage.ts'
import { HomePage } from './HomePage.ts';

type MyFixture={
    loginpage:Loginpage;
    homepage:HomePage;
}

Mytest.extend<MyFixture>({
    loginpage: async({page}, use)=>{
        await use(new Loginpage(page));
    },
    homepage: async({page}, use)=>{
        await use(new HomePage(page));
    }
})



