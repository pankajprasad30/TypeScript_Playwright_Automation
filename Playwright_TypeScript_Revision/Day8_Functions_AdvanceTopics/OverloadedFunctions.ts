/* 
Function Overloading in TypeScript:-
Function overloading allows you to define multiple versions of a function with the same name but different parameters or return types.

Why Use Function Overloading?
• Helps create functions that work differently based on input types.
• Improves code readability and reusability.

Basic Rules for Function Overloading
1. Define Overload Signatures: List all possible ways the function can be called.
2. Single Implementation Signature: There must be one actual function implementation that handles all cases.
3. Ensure Compatibility: The implementation must be compatible with all overload signatures.
.............................................................................................................
1. Step 1: Write a signature of functions.
2. Step 2: We need to implement a function.
3. Step 3: Calling the functions.
*/

// Example 1: Different types of parameter.

function getInfo(id:number):string;
function getInfo(name:string):string;

function getInfo(param: number|string): string
{
    if(typeof param === "number")
    {
        return(`User ID is: ${param}`);
    }
    else{
        return(`User name is: ${param}`);
    }

}
console.log(getInfo(101));// User ID is: 101
console.log(getInfo("Pankaj"));// User name is: Pankaj
/* 
command: tsx OverloadedFunctions.ts
User ID is: 101
User name is: Pankaj
 */


// Example 2: Different numbers of parameters.

function add(a:number, b:number):number;
function add(a:number,b:number,c:number):number;

function add(a:number,b:number,c?:number):number
{
    if (c !== undefined)
    {
        return a+b+c;
    }
    else
    {
        return a+b;
    }
}
console.log(add(10, 20)); // 30
console.log(add(10, 20, 30)); // 60


// Example 3: Different return types.

function processInput(str:string):string;
function processInput(num:number):number;

function processInput(input:string | number): string | number
{
    if(typeof input==="string")
    {
        return input.toUpperCase();
    }
    else{
        return input*2;
    }

}
console.log(processInput("pankaj")); // PANKAJ
console.log(processInput(10)); // 20

// Example 4: Different return types
function greet(name:string): string;
function greet(age:number): string;
function greet(isMarried:boolean): string;

function greet(value: string | number | boolean): string
{
    if(typeof value === "string")
    {
        return `Hello: ${value}`
    }
    else if (typeof value === "number")
    {
        return `You age: ${value}`
    }
    else 
    {
       let result:string = value? "Married" : "Single"
       return result;
    }
}
console.log(greet("Pankaj")); // Hello: Pankaj
console.log(greet(39)); // You age: 39
console.log(greet(true)); // Married
console.log(greet(false)); // Single