

import {test as MyTest, expect} from  '@playwright/test';

type MyData={
    loginData:{
      username: string;
      password: string;
    };
    Creation:{
      title: string;
      description: string;
    };
}

export const myTestData = MyTest.extend<MyData>({
    loginData:async ({}, use) => {
        await use({
            username: 'admin',
            password: 'admin123'
        });
    },
    Creation: async ({}, use) => {
        await use({
            title: 'New Creation',
            description: 'Description for new creation'
        });
    }
});

export {expect} from '@playwright/test';

