/* 
function abc(a:number, b:number, callback:any)// parameters
{
  console.log(10, 20);
  callback();
}
// Call back function
xyz() // another function we are passing as a arguments.
{
   // Call back function
}

function xyz
abc(10, 20, xyz);// arguments
-> In this when we call the function immediately i will invoke the function.
-> Now when we call the function but we don't want to the invoke immediately then

*/
// **********************************************************************************************************************************
/* 

-> Callback and Overloaded Functions in TypeScript.

In TypeScript, functions can have special features like callback functions and function overloading,
making them more powerful and flexible.

1. Callback Functions
A callback function is a function that is passed as an argument to another function and gets executed later.

Why Use Callback Functions?
• Useful when you want a function to execute only after another function completes.
• Common in asynchronous operations like API calls, file handling, or event handling.

Example: Callback Function in TypeScript

// Function that takes a callback as an argument
function greet(name: string, callback: (message: string) => void) 
{
   console.log(name);
   callback("Hello"); // Calling the callback function
}
// Callback function
function showMessage(message: string) 
{
   console.log(message);
}
// Calling the function by passing the callback
greet("Pavan", showMessage);
*/

// Example 1:
// Function that takes call back function as an parameter
function greet(name:string, callBack:(message:string) => void)
{
   console.log(name);
   callBack("Hello"); // Executing the callback function

}
function showMessage(message:string)
{
   console.log(message);
}
// Calling the function by passing the callback function
greet("John", showMessage);

//showMessage("Pankaj");
// tsx CallbackFunction.ts


// Example 2:

function sum(a:number, b:number, callback:(result:number) => void)
{
   let result = a + b;
   callback(result);

}

// Callback function
function displayResult(result:number): void
{
   console.log(result);
}

sum(10,20, displayResult);