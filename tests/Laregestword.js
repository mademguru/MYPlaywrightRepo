


//write function to find the largest word in a string and return it. If there are more than one word with the same length, return the first one.
function largestWord(str) {     

    let words = str.split(' '); //split the string into an array of words
    let largest = ''; //initialize largest word as an empty string
    for (let i = 0; i < words.length; i++) { //loop through the array of words
        if (words[i].length > largest.length) { //if the current word is larger than the largest word
            largest = words[i]; //update the largest word
        }  
    }
    return largest; //return the largest word
}

function testLargestWord(){
    let str='This is a lazy testing';

    let words =str.split(' ');
   let largest="";
   for(let i=0;i<words.length;i++){
    if(words[i].length>largest.length){
        largest=words[i];
    }
 }
 return largest;
}
console.log(testLargestWord());

function testEachCharacterCount(){
    let str='This is a lazy testing';
    let words =str.split(' ');
    let count={};
    for(let i=0;i<words.length;i++){
        let word=words[i];
        for(let j=0;j<word.length;j++){
            let char=word[j];
            if(count[char]){
                count[char]++;
            }else{
                count[char]=1;
            }
        } 
        //return count; 
    }
    return count;  
  };
  console.log(JSON.stringify(testEachCharacterCount()));
