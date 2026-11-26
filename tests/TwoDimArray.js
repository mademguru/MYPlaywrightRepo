let num=[
   [1,2,3],
    [4,5,6],
    [7,8,9]

];

//3x. matrix, 2D Array: rol-colum

console.log(num);

console.log(num[1][2]);


[row][column] // Access element at specific row and column in 2D array



let numArr=[
           [1,2,3],
           [4,5,6],
           [7,8],
           [100,200,300,400],
           [10]
        ];

for (let i = 0; i < numArr.length; i++) {
    for (let j = 0; j < numArr[i].length; j++) {
        process.stdout.write(`${numArr[i][j]} `);
    }
    console.log(); // Move to the next line after each row
}

// Example 1: 2D array (rectangular matrix)
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log("2D Array Example:");
console.log(matrix[1][2]); // 6

// A single loop prints each row. `i` is the row index, and `matrix[i]`
// returns that entire row. `join(" ")` converts the row's columns into
// one space-separated string, so all columns in the current row print together.
for (let i = 0; i < matrix.length; i++) {
    console.log(matrix[i].join(" "));
}

// Example 2: Jagged array (rows with different lengths)
let jaggedArray = [
    [10, 20],
    [30, 40, 50],
    [60],
    [70, 80, 90, 100]
];

console.log("Jagged Array Example:");
for (let i = 0; i < jaggedArray.length; i++) {
    console.log(jaggedArray[i].join(" "));
}
