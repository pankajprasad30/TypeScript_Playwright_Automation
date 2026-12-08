/* 
1. Primitive Data Types (Built-in)
Number
String
Boolean
Null
Undefined
Any
Union type
Void
--> In this we can store one value.

2. Non-Primitive Data Types(Objects)
Array
Class
Function
Interface
Touple etc..
--> In this we can store more than one value.
*/ 

// 1. Number 
// Represents both integer and floating-point numbers.

let age:number = 30;
let price = 25.5;
let big = 312312312;
console.log("Age:", age)
console.log("Price:", price)
console.log("BigNumber:", big)
// tsx DataTypes.ts
console.log(typeof(age)) // number
console.log(typeof age) // number

// 2. String : Textual data
// We can declare string in 3 ways...
// -> Single quote(' '), Double Quote(" "), Back lit(` `)

let firstName:string = "Pankaj";
let lastName:string ="Prasad";
let greeting:string = `Hello ${firstName} ${lastName}`;
console.log("Hello", firstName, lastName)
console.log(greeting)

// 3. Boolean: Represents true / false
let isStudent:boolean = true;
let hasJob:boolean = false;
console.log(`Is Student?`, isStudent); // Is Student? true
console.log(`Has Job?`, hasJob);

// 4. Null and Undefined
// We use it when values are absent.

let emptyValue:null = null;
//emptyValue = 10; // not allowed.

let notAssigned: undefined = undefined;

console.log(emptyValue);
console.log(notAssigned);

let price1:number;
//console.log(price1); // undefined

// 5. Any: this will violates the rule of type safety.
let value1: any = "Pankaj";
console.log(typeof value1);
value1 = 20;
console.log(typeof value1);
value1 = true;
console.log(typeof value1);
console.log(value1);
console.log(typeof value1);

// 6. Union Type: it's not a keyword. (Multiple data types)

let id:number | string | boolean;
id = "ABC123";
console.log(id)

id = 300;
console.log(id);

id = false;
console.log(id)

// 7. Void Type: It is used in function, It is Group of statements which perform certain task.

// if function is not returning anything we put void after semi collon.
function sum():void
{
    console.log(10+20); // 30

}
sum();

// if function return something we need to speciry data type. for example:
function sum1():number
{
    return (20+30)
}
sum1();

function show() : void // void is optional we can put and withoud also we can use it.
{
    console.log("Wellcome Pankaj")
}
show();

function sum2(x: number, y: number):number
{
    return(x+y)

}
let result:number = sum2(200, 300); // store in this in result and then print it.
console.log(result)