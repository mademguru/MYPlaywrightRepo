import { test, expect } from './pagefixture.ts';


test('example test', async ({ loginpage, homepage }) => {   
    await loginpage.goto();

});