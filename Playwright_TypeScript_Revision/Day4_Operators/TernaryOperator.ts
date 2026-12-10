// Ternary / COnditional Operator
// ?:
// Syntax: exp? res1 : res2 ;

// Example 1
let a:number = 100, b:number = 200;
let result: number = (a>b) ? a:b ;
// If condition is true a value will be assignet to result or b value will be assigned to result.
console.log(result) // 200

// Example 2:
let personAge:number = 30;
let ageResult:string = (personAge >= 18)? "Adult" : "Minor";
console.log(ageResult); // Adult

// It's a replacement of if-else condition.