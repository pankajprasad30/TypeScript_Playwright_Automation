// 3. Arrow function: Also called as Lambda functions.
/* 
-> Lambda refers to anonymous functions in programming.
-> Lambda functions are a concise mechanism to represent anonymous functions.
-> These functions are also called as Arrow functions.

--> There are 3 parts to a arrow functions.
1. Parameters- A function may optionally have parameters.
2. The fat arrow notation/lambda notation (=>) - It is also called as the goes to operator.
3. Statements - repressent the functions instruction set.

Arrow functions provide a shorter syntax for writing functions.

Syntax:

let variableName = (parameters): returnType => expression
{
   Block of code
}
variableName (); to call the function
*/

// Example 1: Arrow functions with no parameneters and no return type.
let greet = ():void =>
{
    console.log("Hello Pankaj")
}
greet();
// tsx ArrowFunctions.ts 

// Example 2: Arrow functions with parameneters and return value.
let addition = (a:number, b:number):number => 
{
    return a+b;
}
console.log(addition(2, 3));

// Note** -> When we write arrow function with single line of code then bracket are optional.

// Example 3: Arrow functions with Implicit return (Specific to arrow function).
let add = (a:number, b:number):number =>a*b;
let divsion = (a:number, b:number):number =>a/b;

console.log(add(2, 3)); // 6
console.log(divsion(10, 3)); // 3.3333333333333335
// Note*-> No need to write curly braces and return type for single line of code.


// Example 4: Arrow functions with optional parameters.
let displayDetails = (id:number, name:string, mailID?:string): void => // with quention mark we can make any variable as optional.
// Note*-> When we make first(starting) parameter as optional then all parameters we have to make optional.
{
    console.log("ID:", id);
    console.log("Name:", name);
    // console.log("Email ID:", mailID);

    if(mailID != undefined)
    {
        console.log("Email ID:", mailID)
    } // When we don't want undefined as output we can use this logic.

}
displayDetails(123, "Pankaj", "pankaj@gmail.com");
displayDetails(23,"Pankaj")

// Example 5: Arrow functions with default parameters.
let calculateDiscount = (price:number, rate:number=0.50): void => // =0.50 is called default parameter/value
{
    let discount:number = price*rate;
    console.log("Discount Amount:", discount);
}
calculateDiscount(1000, 0.30);// 300
calculateDiscount(1000); // 500


// Example 6: Arrow function with Rest parameters(We can pass n number of parameters) with multiple types.
let findElements = (...elements:(number | string)[]) => // we can use any also but it's not preferable.
{
    return elements.length;
}
console.log(findElements(2, "Pankaj", 23, 12, 1986, "Prasad")); // 6 // Only number and string we can pass
console.log(findElements(2, 23, 12, 1986)); // 4
console.log(findElements("Pankaj", "Prasad")); // 2