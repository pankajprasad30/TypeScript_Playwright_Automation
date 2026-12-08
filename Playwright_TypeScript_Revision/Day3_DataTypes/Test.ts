// TS is Statically typed programming language.
/* 
let value: number = 30;

data = "Thirty"; // TypeScript error

console.log(value); */

//  node Test.js // No error and giving result--> Thirty
//  tsx Test.ts // No error and giving result--> Thirty
//npx tsc Test.ts // error // 5 data = "Thirty"; // TypeScript error

/* 
Difference between the commands
Command	                     Purpose
node Test.js	             Executes JavaScript
tsx Test.ts	                 Transforms and executes TypeScript
npx tsc Test.ts	             Compiles TypeScript and checks types
npx tsc --noEmit Test.ts	 Checks types without generating JS files

Remember these three points:
1. TypeScript performs static type checking during development/compilation.
2. JavaScript does not enforce TypeScript types at runtime.
3. tsx executes TypeScript without performing full static type checking.
*/

// It follows typesafety
let result2:number = '5'+ 3 ;
console.log(result2)