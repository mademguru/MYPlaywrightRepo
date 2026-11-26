import {chromium, Browser, Page, Locator, expect, FrameLocator} from '@playwright/test';
(async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chromium'});
    const context = await browser.newContext();
    const page: Page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    let frameElement: FrameLocator = await page.frameLocator('#courses-iframe');

     await frameElement.locator(`//li/a[text()='Courses']`).first().click();
})();




function thirdHighestnumber(arr: number[]){


    arr = [...new Set(arr)];
    console.log(arr);
    arr.sort((a:number, b:number) => b - a);
    return arr[1];  
}

console.log(thirdHighestnumber([5, 3, 9,9,-10,-99, 1, 7]));


function countofEachCharacter(str:string){
    let count: {[key: string]: number} = {};
    for(let i = 0; i < str.length; i++){
        const char = str[i];
        if(char === ' '){
            continue;
        }
        if(!count[char]){
            count[char] = 1;
        } else {
            count[char]++;
        }
    }
    return count;
}
console.log(countofEachCharacter("hello world"));

Object.entries(countofEachCharacter("hello world")).forEach(([key, value]) => {
    console.log(`${key}: ${value}`);
});

const repeatedMoreThanTwice = Object.entries(countofEachCharacter("hello world"))
    .filter(([, value]) => value > 1)
    .map(([key]) => key);

console.log(repeatedMoreThanTwice);

//Object.entries(countofEachCharacter("hello world")).filter(([key, value])=> key==='l').map(([key]) => key);
console.log(Object.entries(countofEachCharacter("hello world"))
    .find(([key]) => key === 'l')?.[1] ?? 0);


    let t1=new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve("load page is Successful");
        }, 1000);
    });

   

    let t2=new Promise((resolve, reject)=>{
        setTimeout(()=>{
            reject("load page is failed");
        }, 2000);
    });

     

    let t3=new Promise((resolve, reject)=>{
        setTimeout(()=>{
            reject("load page is failed 2");
        }, 1000);
    });

    Promise.all([t1, t2, t3])
        .then((values) => {
            console.log(values);
        })
        .catch((error) => {
            console.log(error);
        });


class test{

    public name='guru';
    public age=22;
    public city='New York';
    readonly country='USA';
    private salary=25000;
    protected department='Engineering';

    constructor(){
        this.age=this.age;
        this.city=this.city;    
    }
}

const t = new test();
console.log(t.name);
console.log(t.age);
console.log(t.city);
console.log(t.country);
// console.log(t.salary); // This will cause an error because salary is private
// console.log(t.department); // This will cause an error because department is protected
console.log(t);

//How to access department outside class
class ExtendedTest extends test{
    getDeparment(){
        return this.department;
    }
}

const et = new ExtendedTest();
console.log(et.getDeparment());   


class empDetails{
    public name: string;
    public age: number;
    public city: string;

    constructor(name: string, age: number, city: string){
        this.name = name;
        this.age = age;
        this.city = city;
    }

    public getDetails(){
        return `Name: ${this.name}, Age: ${this.age}, City: ${this.city}`;
    }
}

let re= new empDetails("Guru", 22, "New York");
console.log(re.getDetails());




export class Employee extends empDetails{
    public employerlocation:string;
    public branch:string;
    constructor(name: string, age: number, city: string, employerlocation: string, branch: string){
        super(name, age, city);
        this.employerlocation = employerlocation;
        this.branch = branch;
    }

    public getEmployeeDetails(){
        return `Employer Location: ${this.employerlocation}, Branch: ${this.branch}`;
    }
}