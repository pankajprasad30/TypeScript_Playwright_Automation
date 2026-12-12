/* 
Looping Statements in TypeScript:

Looping statements in TypeScript allow executing a block of code multiple times based on a condition. 

1. while Loop: The while loop executes a block of code as long as the condition is true.
2. do-while Loop: The do-while loop executes the code at least once before checking the condition.
3. for Loop: The for loop is useful when the number of iterations is known.
4. break Statement: The break statement stops the loop immediately when a condition is met.
5. continue Statement: The continue statement skips the current iteration and moves to the next one.

Comparison: while Loop vs do-while Loop
Feature                 while Loop                         do-while Loop
Condition Check         Before execution                   After first execution
Execution Guarante      May not execute if the 
                        condition is false initially       Executes at least once

Syntax:

while (condition) 
{
    // Code to execute
}
*/

// Note: Terminal: Press Ctrl + C to terminate the running program in case is excutes to infinity.

console.log("***************while Loop******************")
// Example 1: Print 1 to 10.
let i:number = 1;
while(i<=10)
{
    console.log(i);
    i++;
}

// Example 2: Print even number between 1 to 10.
/* let y:number = 2;
while(y<=10)
{
    console.log(y);
    y += 2;
} */

// Example 3: Another way using while and if block, Print even number between 1 to 10.
let y:number = 2;
while(y<=10)
{
    if(y%2 == 0)
    {
        console.log(y);
    }
    y += 2;
}

// Example 4: Print odd number between 1 to 10.
let q:number = 1;
while(q<=10)
{
    if(q%2 != 0)
    {
        console.log(q);
    }
    q += 2;
}

// Example 5: Print 1 to 10 in decending order.
let a:number = 10;
while(a>=1)
{
    console.log(a);
    a--;

}
