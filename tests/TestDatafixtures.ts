import {test as baseTest} from './pagefixture.ts';
import { Loginpage } from './Loginpage.ts';
import { HomePage } from './HomePage.ts';


type mypages={
    loginpage: Loginpage,
    homepage: HomePage
}


baseTest.extend<mypages>({
    loginpage:async({page}, use)=>{
        await use(new Loginpage(page));
    },
    homepage:async({page}, use)=>{
        await use(new HomePage(page));
    }
})