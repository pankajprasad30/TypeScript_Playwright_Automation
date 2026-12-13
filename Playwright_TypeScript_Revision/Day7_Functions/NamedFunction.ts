// Function: A block of code which we can re-use.(It will be invoked when we call it by it's name)
/* 
1. Named Functions: A function that is declared with name.

Syntax:-
function functionName(parameters): returnType 
{
    // block of code
}
functionName(); // Calling/Invoking the function

*/

// Example 1: Named function with no parameter and no return type.
function display(): void
{ 
    console.log("Welcome to TypeScript")
}
display(); // Calling function
// tsx NamedFunction.ts

// Example 2: Named function with parameter and return type.
function addNumbers(x:number, y:number):number
{
    return x+y;
}
let result:number = addNumbers(12, 13);
console.log(result);// 25
//console.log(addNumbers(10, 20)); // 30 // Direct way

// Example 3: Named function with Rest parameters(We can pass n number of parameters).
function addNum(...nums:number[]) // Return type is not required
{
    let i;
    let sum:number = 0;

    for(i=0; i<nums.length; i++){
        sum = sum + nums[i];
    }
    console.log("sum of the numbers:", sum)
}
addNum(2, 4); // sum of the numbers: 6
addNum(10, 20, 30, 40, 50); // sum of the numbers: 150
// Note*: Data type need to be same.


// Example 4: Named function with Rest parameters(We can pass n number of parameters) with multiple types.
function findElements(...elements:(number | string)[]) // we can use any also but it's not preferable.
{
    return elements.length;
}
console.log(findElements(2, "Pankaj", 23, 12, 1986, "Prasad")); // 6 // Only number and string we can pass
console.log(findElements(2, 23, 12, 1986)); // 4
console.log(findElements("Pankaj", "Prasad")); // 2

// Example 5: Named function with optional parameters.
function displayDetails(id:number, name:string, mailID?:string): void // with quention mark we can make any variable as optional.
{
    console.log("ID:", id);
    console.log("Name:", name);
   // console.log("Email ID:", mailID);

    if(mailID != undefined)
    {
        console.log("Email ID:", mailID)
    } // When we don't want undefined as output we can use this logic.

}
displayDetails(123, "Pankaj", "pankaj@gmail.com");//
/* ID: 123
Name: Pankaj
Email ID: pankaj@gmail.com */
displayDetails(123, "Pankaj");//
/* ID: 123
Name: Pankaj
Email ID: undefined */


// Example 6: Named function with default parameters.
function calculateDiscount(price:number, rate:number=0.50): void // =0.50 is called default parameter/value
{
    let discount:number = price*rate;
    console.log("Discount Amount:", discount);
}
calculateDiscount(1000, 0.30);// 300
calculateDiscount(1000); // 500
// We we are explicitly pass value that will be considered.