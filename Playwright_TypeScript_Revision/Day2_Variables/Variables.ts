//console.log("Pankaj") // Single line comment // Double forward slash // Press-> ctrl + /

/*console.log("Pankaj")
console.log("Pankaj")
console.log("Pankaj")
console.log("Pankaj")
console.log("Pankaj")*/ // Multi line comment // Select group--> shift + alt + a

/* console.log("Pankaj")
console.log("Pankaj")
console.log("Pankaj") */


// Variable concepts:
// Variable: It's a container which hold/store some data.
// In this(JS/TS) we declare variable with three keywords--> var, let, const
// In this specifying datatype is optional

// Syntax:          keword variableName : data_type(optional) = value
// Example:         var age : number = 30;
// Ex :             var age = 10;

var age = 30;
console.log(age)

// Terminal commant to run TS code: tsx Variables.ts

// var       let          const
//....................................
/* How to diffentiate
1. Scope (Functional and Block scope)
2. Declaration/Value Assignment
3. Re-declaration
4. Re-initialization/Re-assignment
5. Hoisting

var->   Is not recommented to use, insteat use let and const in modern java script.
let->   Use let when we need to change the value.
const-> Use const when we need to have fixed value.
*/

// 1. Scope: Accesable area (Functional(var) & Block Scope(let, const))

// Example 1: var comes under functional scope.
function varScope()// Function
{
    if(true)// Block
    {
        var msg="Hello world";
        console.log(msg);
    }
    console.log(msg);
}
varScope();

// Example 2: let & const comes under block scope.
function blockScope()// Function
{
    if(true)// Block
    {
        let msg="Hello let";
        const greet ="Hello const";
        console.log(msg);
        console.log(greet);
    }
    //console.log(msg); // can not access
    //console.log(greet); // can not access
}
blockScope();

// Example 3: let & const comes under block scope.
function scopeDifference()
{
    if(true)
    {
        var num1 = 10;
        let num2 = 20;
        const num3 = 30;
        console.log(num1)
        console.log(num2)
        console.log(num3)
    }
    console.log(num1) // access
    //console.log(num2) // can not access, Not able to find
    //console.log(num3)
}
scopeDifference()

// 2. Declaration/Value Assignment

// Example 1: Var can be declared without initialization.
var x; // declaration
console.log(x); 
x=30; // intialization
console.log(x); // 30

// Example 2: let can be declared without initialization.
let y;
console.log(y) // undefined
y = 20;
console.log(y) // 20

// Example 3: const must be initialized at the time of declaration.
// const z;
const z = 50;
console.log(z) // triggerUncaughtException( 


// 3. Re-declaration: 
// var: allow redeclaration
// let & const: do not allow re-declaration. 

// Example 1: var: allow redeclaration // This funcationality is not safe that's why we don't use.
var city = "Chabua";
var city = "Los Angeles"
console.log(city)

// Example 2: let & const: do not allow re-declaration.
let country = "India";
//let country = "USA"; // error // Redeclaration is not allowed.

const plannet = "Earth";
// const plannet = "Mars"; // error // Redeclaration is not allowed.

// 4. Re-initialization/Re-assignment
// var and let-> Re-assignment is allowed
// const-> Re-assignment not allowed

// Example 1: var and let-> Re-initialization is allowed
var qa = "Automation";
qa = "Manual";
console.log(qa)

let age1 = 40;
age1 = 50;
console.log(age1)

// Example 2: const-> Re-assignment not allowed
const cityName = "Bangalore";
//cityName = "XYZ"; // error // Re-assignment not allowed
console.log(cityName)

// 5. Hoisting: printing output first then initializing and declaring.
// console.log(a) // undefined // before declaration we are trying to access the value
var a = 10;
console.log(a)

// console.log(b); // Error // ReferenceError: Cannot access 'b' before initialization
let b = 60;
console.log(b);

// console.log(c) // error //ReferenceError: Cannot access 'c' before initialization
const c = 100;
console.log(c)