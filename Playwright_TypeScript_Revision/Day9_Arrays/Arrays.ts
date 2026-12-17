/* 
Arrays in TypeScript: 
An array in TypeScript is a special type of variable that can store multiple values. 
These values can be of the same type or a combination of different types.

-> An array is a special type of variable that stores multiple values.
-> The values can be of same or different data types.
-> Arrays are declared using `[]` or the generic `Array<T> types`.
-> Indexing start from 0.
-> Arrays are an ordered collection of elements.
*/

// Approach 1: using leteral

/* let names:string[]=[]; // Declaration

// Initialization / assiging values
names[0]="Pankaj";
names[1]="Darshika";
names[2]="Neha";
names[3]="Prasad";
console.log(names); // [ 'Pankaj', 'Darshika', 'Neha', 'Prasad' ] */

let names:string[]=["Pankaj", "Darshika", "Neha", "Prasad"] // declaration + initialization

console.log(names); // [ 'Pankaj', 'Darshika', 'Neha', 'Prasad' ]
// tsx Arrays.ts

// Approach 2: using Generic Array<T> type

let empNames: Array<string> = ["Pankaj", "Darshika", "Neha", "Prasad", "Urmila", "Ram"];
let empID: Array<number> = [121, 232, 343, 454, 565];
let data: Array<string | number> = ["Pankaj", 121, "Neha", 232, "Darhika", 343, "Prasad", "Ram"];
let mixedData: Array<any> = [1, 2.2, null, "Pankaj", true];

console.log(empNames);
console.log(empNames[0]); // print 0 index value.
console.log("Size of Array: ", empNames.length); // 6

// Example 1: Iterating over an array using traditional for loop.
console.log("******** empNames **********")

for (let i=0; i<=empNames.length-1; i++) // i<=empNames.length-1 or i<empNames.length
{
    console.log(empNames[i]); // i-> is representing an index.
}

// Example 2: Iterating using 'for...in' loop (indexes)
console.log("************* empID ***************")

for(let i in empID)
{
    console.log(empID[i]);
}


// Example 3: Iterating using 'for...of' loop (values)
console.log("************* data ***************")

for(let value of data)
{
    console.log(value);
}

// Example 4: Passing an Array to the function.
// search an element in an array using function.

function search(ele:number, arr:number[]): boolean
{
    for(let i=0; i<arr.length; i++)
    {
        if(arr[i]===ele)
        {
            return true; // Element found
        }
    }
    return false;

}
let arr:number[] = [10, 20, 30, 40, 50];
console.log(search(30, arr)); // true
console.log(search(300, arr)); // false


// Example 5: A function takes an Array and return as array.

function capitalizeWords(arr:string[]): string[]
{
    let result:string[] = [];
    for(let i=0; i<arr.length; i++)
    {
        result[i] = arr[i].toUpperCase();
    }
    return result;
}
let words:string[] = ["hello", 'Pankaj', `Prasad`, "typescript"];
console.log(capitalizeWords(words));