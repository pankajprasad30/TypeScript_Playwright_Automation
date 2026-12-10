// Increment   ++
// Decrement   --

let x:number = 10;
//x = x + 1;
//x++; // It will increment by 1 // Also called --> Post Increment

//console.log(x); // 11
// tsx IncrementAndDecrementOperators.ts


//++x; // Pre Increment Operator
//console.log(x); // 11

/* // Post increment
let res : number = x++; // In this first value will be assigned then it will increment.
console.log(res); // 10 
console.log(x); // 11 */

// Pre Increment
let res : number = ++x; // first it will increment the value then it will assign.
console.log(res); // 11
console.log(x); // 11 

let y : number = 20;
// y--;
// console.log(y)

/* let result : number = y--;
console.log(result) // 20
console.log(y) // 19 */

let result : number = --y;
console.log(result) // 19
console.log(y) // 19