import { Browser, chromium, Locator, Page } from "playwright";
import { BasePage } from "./BasePage.ts";


export class SearchPage extends BasePage{

    private readonly search:Locator;
    private readonly searchButton:Locator;

    constructor(page:Page){
        super(page);
        this.search = this.page.locator('');
        this.searchButton = this.page.locator("input[name='btnK']");
    }
    
}


interface person{
    name:string;
    age:number;
}

interface person{
    name:string;
    age:number;
     greet(): Promise<void>;
}

export class demo1 implements person{
    name:string;
    age:number;

    constructor(name:string, age:number){
        this.name = name;
        this.age = age;
    }

    async greet(): Promise<void> {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

//interface and type both get implemented in a class
//interface can have two same names, type won't allows same name
// interface can be merged but type cannot be merged 


//can u merge two interfaces with the same name example below   
    interface person{
        greet(): Promise<void>;
    }  
     interface person{
        greet(): Promise<void>;
        bye(): Promise<void>;
    } 
    
    //merge above person interface
        // The person interface now has both greet() and bye() methods due to merging   
            interface person{
                greet(): Promise<void>;
                bye(): Promise<void>;
            }


            type student={
                name: string;
                age: number;
                id: number;
            }

            type college = student &{
                collegeName: string;
            }
let datamap:Map<string, string|number> = new Map();

async function test(){
    let browser:Browser=await chromium.launch({'channel': 'chrome'});
    let page:Page = await browser.newPage();

    await page.goto('https://www.google.com');

   let metData = await page.locator('#input data').allInnerTexts();

   //let dataMap:Map<string, string|number> = new Map();

   for(let data of metData){
          let parts:string[] = data.split(':');
          let metkey =parts[0].trim();
          let metvalue = parts[1].trim();
          datamap.set(metkey, metvalue);    
    }

    let metPrice = await page.locator('#input data').innerText();

       let priceparts:string[] = metPrice.split(':');
       datamap.set("Actual Price", priceparts[0].trim());
       datamap.set("Actual Price Value", priceparts[1].trim());

     
}

async function getProdcutInfo(){
     await test();
     return datamap;
    
    
}

//diff blw type and interface
//interface can be merged, type cannot
//interface can have multiple declarations with the same name, type cannot
//interface is used to define the shape of an object, type can define primitive, union, intersection, tuple, etc.





    