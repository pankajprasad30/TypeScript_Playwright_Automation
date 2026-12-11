/* 
Statements
1. Conditional / Statements
2. Looping / Iterative
*/

/* 
1. Conditional / Statements
• if → Executes code if condition is true.
• if-else → Executes one block for true, another for false.
• if-else-if → Checks multiple conditions sequentially.
• switch-case → Compares a value against multiple cases for efficiency.
*/

// Conditional Statements in TypeScript
// Conditional Statements in typescript help in decision-making based on conditions.

console.log("************if statement*****************")
/* 
The if statements executes a block of code if a specified condition is true.
If the condition evaluates to false, the condition inside the if block is skipped.
Syntax:
if (condition)
{
     // Code to execute if condition is true
}
*/
// Example:

let age:number = 30;
if(age>=18)
{
    console.log("Eligible to vote.")
}
// tsx ConditionalStatements.ts

console.log("************if-else statement*****************")
// The if -else statement executes one block of code if the condition is true and another block if the condition is false.
/* 
Syntax:
if(condition)
{   
    // code to execute if condition is true
} else 
{
    // code to execute if condition is false
}

*/
//Example: even/odd program
let num:number = 10;
if(num%2 === 0)
{
    console.log("Even number")
} 
else 
{
    console.log("Odd number")

}

// Nested if-else
console.log("************if-else if*****************")
// It is used when multiple condition need to be checked sequentially.
/* 
Syntax:
if (condition1) {
// Code for condition1
} else if (condition2) {
// Code for condition2
} else if (condition3) {
// Code for condition3
} else {
// Code to execute if none of the conditions are true
}
*/

// Example:
let marks:number = 21 ;
if (marks >= 90)
{
    console.log("Grade A")
} else if (marks >= 75)
{
    console.log("Grade B")
} else if (marks >= 35)
{
    console.log("Grade C")
} else 
{
    console.log("Failed in exam")
}

// switch-case Statement
console.log("************switch-case Statement*****************")
/* 
•The switch statement allows testing a variable against multiple values (case).
•If a match is found, that case block executes. The break statement stops execution after a match.
•The default case runs if no match is found.

Syntax:

switch (expression) {
case value1:
// Code for case value1
break;
case value2:
// Code for case value2
break;
case value3:
// Code for case value3
break;
default:
// Code to execute if no case matches
}
*/
// Example:
let day:number = 3;
switch(day) {
    case 1: console.log("Monday")
    break;
    case 2: console.log("Tuesday")
    break;
    case 3: console.log("Wednessday")
    break;
    case 4: console.log("Thurnsday")
    break;
    case 5: console.log("Friday")
    break;
    case 6: console.log("Saturday")
    break;
    case 7: console.log("Sunday")
    break;
    default: console.log("Invalid day")
}

// TS code execution : tsx ConditionalStatements.ts