//3. for Loop: The for loop is useful when the number of iterations is known.
/* 
The for loop is useful when the number of iterations is known.

Syntax:
for (initialization; condition; increment/decrement) 
{
     // Code to execute
}
*/

// Example 1: Print 1 to 10.
for(let i:number=1; i<=10; i++)
{
    console.log(i)
}
// Example 2: Print even number between 1 to 10.
// Method 1:
for(let y:number = 2; y<=10; y+=2)
{
    console.log(y)
}
console.log("************************")
// Method 2:
for(let y1:number = 1; y1<=10; y1++)
{
    if(y1%2 == 0) {
        console.log(y1)
    }
    
}

// Example 3: Print 10 to 1.
for(let q:number=10; q>=1; q--)
{
    console.log(q)
}
// tsx ForLoop.ts

console.log("***********Global a and local a difference*************")
// Example 3: Print 10 to 1.
let a:number;// Global variable
for(let a:number=1; a<=10; a++) // Local variable (Block-scoped)
{
    console.log(a)
}
//console.log(a) // 11 // While its coming out from loop it will increment once.

/* 
Note:
-> Both variables have the same name (a), but they belong to different scopes.
-> The first variable a is declared outside the for loop.
-> The second variable a is declared inside the for loop using let.
-> Since let is block-scoped, the variable declared inside the for loop is accessible only within that block.
-> The inner variable shadows (hides) the outer variable inside the loop.
-> Therefore, TypeScript does not throw a redeclaration error because both variables belong to different scopes.
 */

let w:number;
for(w= 1; w<=5; w++);
console.log(w); // 6
// Since w is declared outside the loop using let, you can access it after the loop.