let fruits=["apple", "banana", "cherry", "cherry", 'Guava'];

let count:{[key:string]:number}={}

for (let fruit of fruits) {
    count[fruit] = (count[fruit] ?? 0) + 1;
}
console.log(count);

let uniqueFruits = fruits.filter(fruit=> count[fruit]===1);
console.log(uniqueFruits);  
//how many times apple appears
console.log(`Cherry appears ${count["cherry"] || 0} times`);

let nums=[2,4,5,6,7,5,1,2];

let count1: { [key: number]: number }={};
for(let num of nums){
    if(count1[num]){
        count1[num]++;
    }else{
        count1[num]=1;
    }
}
console.log(count1);
//how many times 5 appears
console.log(`5 appears ${count1[5] || undefined} times`);

nums.filter(num=> count1[num]===2).forEach(num=> console.log(`${num} appears exactly 2 times`));


let days=["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];;

let howmanyday= days.length-2;

days.splice(0, howmanyday);
console.log(days);
//days.splice(0,2,"1000");
//console.log(days);

//provide some examples of fallback values
//what is fallback in js
//A fallback value is a default value that is used when the expected value is undefined or null.
//Example:
let name = undefined;
let displayName = name || "Guest";
console.log(displayName); // Output: "Guest"

let age = null;
let displayAge = age || 18;
console.log(displayAge); // Output: 18

let city="253Hyderabad23";

//remove all non-alphabetic characters from the city string
// let cleanCity = city.replace(/[^a-zA-Z]/g, "");
// console.log(cleanCity); // Output: "Hyderabad"   

let cleanCityNumbers = city.replace(/[^0-9]/, "");
console.log(cleanCityNumbers); // Output: "25323"


let number=["1", "2", "3", "4", "5"];

import { test, expect } from '@playwright/test';

test('compare dropdown values with expected list', async ({ page }) => {
    await page.goto('https://example.com/dropdown-page');

    const dropdown = page.locator('#myDropdown');

    // fetch all option texts from the dropdown
    const actual = (await dropdown.locator('option').allTextContents())
        .map(text => text.trim());

    console.log('Actual dropdown values:', actual);
    console.log('Expected dropdown values:', number);

    // compare both arrays
    const isSame =
        actual.length === number.length &&
        actual.every((value, index) => value === number[index]);

        actual.length=== number.length && 
        actual.every((value, index)=> value===number[index]);

    if (isSame) {
        console.log('Both are same. Data:', actual);
    } else {
        console.log('Mismatch found.');
        console.log('Missing in dropdown:', number.filter(v => !actual.includes(v)));
        console.log('Extra in dropdown:', actual.filter(v => !number.includes(v)));
    }

    expect(actual).toEqual(number);
});
