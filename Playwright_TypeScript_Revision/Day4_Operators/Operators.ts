let a:number = 10;
let b:number = 20;

// same above code in single line.

let a1:number = 21, a2:number = 22;

console.log("*********************Arithmetic Operators***************************")
// Arithmetic Operators:
console.log(a+b); // Addition
console.log(b-a); // Subtraction
console.log(a*b); // Multiplication
console.log(a/b); // Division: Returns the quotient (result of division)
console.log(a%b); // Modulus: Returns the remainder after division
console.log(5**2); // Exponential // means 5*5 = 25

// Assignment Operators
a = 10;
b = 5;
//a = a+b
//a += b // shortcut
console.log(a += b);
console.log("*********************Assignment Operators***************************")
console.log(a += b); // Addition --> 20
console.log(b -= a); // Subtraction
console.log(a *= b); // Multiplication
console.log(a /= b); // Division: Returns the quotient (result of division)
console.log(a %= b); // Modulus: Returns the remainder after division

//Relational/Comparision Operators: It compares and reaturns always boolean value.--> true/false
// >   <   >=   <=   ==   !=   ===(Strict equal to)

console.log("**************Relational Operators******************")
a = 20;
b = 30;

console.log(a>b); // false
console.log(a<b); // true
console.log(a<=b); // true
console.log(a>=b); // flase
console.log(a==b); // flase
console.log(a!=b); // true
console.log(a===b); // flase
console.log("******************=(Equality) and ===(Strict Equality)************************")
// Difference between ==(Equality) and ===(Strict Equality)
let num1 : any = 10; // number
let num2 : any = '10' // string
console.log(num1 == num2)  // true // It compares only values.
console.log(num1 === num2) // flase // It will compare value & type.

// tsx Operators.ts


// Logical operators:-->  &&(and), ||(or), !(not)
// words only with boolean variables.
// return true / false

/* 
b1        b2       &&        ||        !b1
.............................................
true      true    true      true      false
true      false   false     true
false     true    false     true      true
false     false   false     false
*/

console.log("***************Logical Operators*********************")
let b1: boolean = true;
let b2: boolean = false;
console.log(b1 && b2); // false
console.log(b1 || b2); // true
console.log(!b1); // false
console.log(!b2); // true

// COmbination of Logical and Relational Operators
console.log("**************Logical and Relational Operators****************")
console.log(20>10 && 10>5); // true
console.log(10<20 || 5>10); // true