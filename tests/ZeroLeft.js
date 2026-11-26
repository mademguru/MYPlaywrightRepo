

function ZerosToLeft(arr){

    let nonZeroCount=0;

    for(let i=0;i<arr.length;i++){
        if(arr[i]!==0){
            [arr[nonZeroCount],arr[i]]=[arr[i],arr[nonZeroCount]]
            nonZeroCount++;
        }
    }
    return arr;
}

console.log(ZerosToLeft([0,1,0,3,12]));

function zeroToRight(arr){
    let nonZeroCount=arr.length-1;

    for(let i=arr.length-1;i>=0;i--){
        if(arr[i]!==0){
            [arr[nonZeroCount],arr[i]]=[arr[i],arr[nonZeroCount]]
            nonZeroCount--;
        }
    }
    return arr;
}
console.log(zeroToRight([0,1,0,3,12]));


function countOfLetters(str){
    let count={};
    for(let char of str){
        if(count[char]){
            count[char]++;
        }else{
            count[char]=1;
        }
    }
    return count;
}
console.log(countOfLetters("hello world"));

let rs=countOfLetters("hello world");
//need c count of 2 times repeated using filter
let repeatedTwice = Object.keys(rs).filter(key => rs[key] === 2);
//any other way using fiter
let repeatedTwiceAlt = Object.entries(rs).filter(([key, value]) => value === 2)
.map(([key, value]) => key);
console.log(repeatedTwiceAlt);
console.log(repeatedTwice);

let count={
    'a':2,
    "c":1,
    "d":2
}  
console.log(Object.entries(count).filter(([key, value]) => value > 2));



function initBrowser(browser){
   switch (browser) {
    case 'chrome':
        return true;
    case 'firefox':
        return true;
   
    default:
        console.log(`Please pass valid browser`);
        return false;
   }
}

function callBackTest(browser, url, callback){
     

      if(callback(browser)){
        console.log(`Launch URL of the application as ${url}`);
      }
}

callBackTest('IE', "https://google.com", initBrowser);

let names=["Alice", "Bob", "Charlie"];

console.log(names.map(n=> n.concat(" Reddy")));

let num=[1,2,3,4,5];


//write a function to make every word first letter to capital in js
function capitalizeWords(str){
    return str.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

//write a function to reverse every word in a sentence in js

console.log(capitalizeWords("hello world from javascript"));
function reverseWords(str){
    return str.split(" ").map(word => word.split("").reverse().join("")).join(" ");
}

//write afunction to capitalize each word last letter in js
function capitalizeLastLetterWords(str){
    return str.split(" ").map(word => word.slice(0, -1) + word.charAt(word.length - 1).toUpperCase()).join(" ");
}
console.log(capitalizeLastLetterWords("hello world from javascript"));
console.log(reverseWords("hello world from javascript"));

let fruits="hello happy testing";

console.log(fruits.split(" ").map(word=> word.slice(0,-1)));

let fruit="apple";
console.log(fruit.split("").map());


function last(str){
    return str.split(" ").map(word => word.slice(0,-1) + word.charAt(word.length - 1)).join(" ");
}

function printNegativeNumberPattern(rows) {
    let number = -1;

    for (let row = rows; row > 0; row--) {
        const values = [];

        for (let column = 0; column < row; column++) {
            values.push(number--);
        }

        console.log(values.join(", "));
    }
}

printNegativeNumberPattern(5);

setTimeout(function (name){
    console.log(`hi ${name}`);
}, 5000, 'peter');

let n="helooAllol";
//I want the index of the second occurrence of 'l' in the string n  
let second=n.indexOf('l', n.indexOf('l') + 1);
console.log(second);
let third=n.indexOf('l', second + 1);
console.log(third);


//make every first character to upper case

function capitalizeFirstLetter(str){
    return str.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}
console.log(capitalizeFirstLetter("hello world from javascript"));

str.split(" ").map(word=> word.slice(0,-1)+word.charAt(word.length - 1).toUpperCase()).join(" ");


let nam=["ram", "peter", "sham","guru"];
nam.map(nn=> nn.length%2==0).map(isEven => isEven ? "even" : "odd");
console.log(nam.map(nn=> nn.length%2==0));//how to print even data
console.log(nam.filter(nn=> nn.length%2==0));//print only even length names

//count of each character in string
let ss="My name is khan";
let charCount = {};
for (let char of ss) {
    charCount[char] = (charCount[char] || 0) + 1;
}
console.log(charCount);

console.log(Object.entries(charCount).filter(([char, count])=> count>1));
//ignore spaces
console.log(Object.entries(charCount).filter(([char, count])=> count>1 && char !== ' '));

//prime numbers programm 1 to 100
for (let i = 2; i <= 100; i++) {
    let isPrime = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
        if (i % j === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        console.log(i);
    }
}

//check given number prime number or not
function isPrimeNumber(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

console.log(isPrimeNumber(7)); // true
console.log(isPrimeNumber(10)); // false





//when to use map, filter, reduce come with some examples
    // Example array
    const numbers = [1, 2, 3, 4, 5];

    // Using map to double each number
    const doubled = numbers.map(num => num * 2);
    console.log("Doubled:", doubled);

    // Using filter to get even numbers
    const evenNumbers = numbers.filter(num => num % 2 === 0);
    console.log("Even Numbers:", evenNumbers);

     const numbers1 = [1, 2, 3, 4, 5];
    // Using reduce to get the sum of numbers
    const sum = numbers1.reduce((acc, num) => acc + num, 10);
    console.log("Sum:", sum);  
    
    
    for(let i=2;i<=100;i++){
        let isPrime = true;
        for(let j=2;j<=Math.sqrt(i);j++){
            if(i%j===0){
                isPrime = false;
                break;
            }
        }
        if(isPrime){
            console.log(i);
        }
    }


    function isPrimeNumber(num){
        if (num <= 1) return false;
        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) {
                return false;
            }
        }
        return true;
    }

    console.log(isPrimeNumber(97));

//write programm on thrid highest number in array
const arr = [10, 4, 3, 50, 23,-23, 90];

const uniqueArr = [...new Set(arr)]; // remove duplicates before sorting    
console.log(uniqueArr);
// sort() mutates uniqueArr in place. For each pair of values, the comparator
// returns a positive value when `a` should come after `b`, so the result is
// ordered from highest to lowest. Without this callback, values are compared
// as strings (for example, 90 would come before 10 incorrectly).
uniqueArr.sort((a, b) => b - a);
console.log(uniqueArr);
const thirdHighest = uniqueArr[2];
console.log("Third Highest Number:", thirdHighest); 


let nm=[10,20,4,0,4,0,9,18,0]

function moveZerotoRight(){
    let nonZeroIndex = 0;
    for (let i = 0; i < nm.length; i++) {
        if (nm[i] !== 0) {
            [nm[nonZeroIndex], nm[i]] = [nm[i], nm[nonZeroIndex]];
            nonZeroIndex++;
        }
    }
}
moveZerotoRight();
console.log(nm);

function moveZerotoLeft(num){
    let nonZeroIndex = num.length - 1;
    for (let i = num.length - 1; i >= 0; i--) {
        if (num[i] !== 0) {
            [num[nonZeroIndex], num[i]] = [num[i], num[nonZeroIndex]];
            nonZeroIndex--;
        }
    }
}

moveZerotoLeft(nm);
console.log(nm);    

}

let nae="john peter count"

function countOfEachCharacter(nae){
    const count = {};
    for (let i = 0; i < nae.length; i++ ) {
        const char = nae[i];
        if (count[char]) {
            count[char]++;
        } else {
            count[char] = 1;
        }
    }
    return count;
}
console.log(countOfEachCharacter(nae));
//add ignore to above programme


let myPromise=new Promise((resolve, reject)=>{
    let condition = true;
    if(condition){
      setTimeout(() => {
        resolve("Done");
      }, 2000);
    }
    else{
        reject("Failed");
    }
});

myPromise.then((result)=>{
    console.log(result);
}).catch((error)=>{
    console.log(error);
});

function fetchuser(condition){
    return new Promise((resolve, reject)=>{
        if(condition){
            let User={name:"John", age:30};
            resolve(User);
        } else {
            reject("Failed to fetch user");
        }
    });
}

fetchuser(true).then((user)=>{
    console.log(user.age);
    console.log(user);
}).catch((error)=>{
    console.log(error);
});



function startmachine(callback){
    console.log(`start machine`);
      callback();
}
function stopmachine(callback){
    console.log(`stop machine`);
    callback();
}


startmachine(()=>{
    stopmachine(()=>{
        console.log(`Machine operations completed`);
    });
});

