

import { test } from './pagefixture.ts';
import { myTest, expect } from './testDatafixture.ts';

test('test logindata', async({loginData})=>{
    expect(loginData.username).toBe('admin');
    expect(loginData.password).toBe('admin123');
})