import { Page } from '@playwright/test';
import { BasePage } from './BasePage.ts';

export class Loginpage extends BasePage{

    constructor(page:Page){
        super(page);
    }


    async goto(){
        await this.page.goto('https://google.com');
    }
}