// 2. Anonymous Functions: We don't specify any name in fucntion or also called as nameless function.

/* 
An anonymous function does not have a name. It is usually assigned to a variable.
Syntax
let variableName = function(parameters): returnType 
{
  // function body
} 
variableName(); // calling the function/ invoke the function
*/

// Example 1: Anonymous function
let message = function(): string
{
    return "Hello TypeScript"
}
console.log(message());
// tsx AnonymousFunction.ts

// Example 2: Anonymous function with parameters.
let multiply = function(a:number, b:number):number
{
    return a*b;
}
console.log(multiply(2, 5)); // 10