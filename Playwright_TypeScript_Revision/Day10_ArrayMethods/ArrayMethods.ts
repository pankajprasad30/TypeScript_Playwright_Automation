/* 

*/
//tsx ArrayMethods.ts
let numbers:number[] = [1, 2, 3, 4, 5];
let fruits:string[] = ['Apple', 'Banana', 'Orange', 'Pinapple', 'Grapes'];

console.log("Numbers Array: ", numbers); // [ 1, 2, 3, 4, 5 ]
console.log("Fruits Array: ", fruits); // [ 'Apple', 'Banana', 'Orange', 'Pinapple', 'Grapes' ]

// lengths - Attribute (note a method)
console.log("Size of numbers array: ", numbers.length); //Size of numbers array:  5
console.log("Size of fruits array: ", fruits.length); // Size of fruits array:  5

// Methods of an Array
// 1. push()- Adds single/multiple elements to the end of an array.
// Syntax: array.push(element1, ..., elementN)

numbers.push(10, 11);
console.log("After push(): ", numbers);// [1, 2, 3, 4, 5, 10, 11]

// 2. pop()- Remove the last element of an array
// Syntax: array.pop()

let lastFruit = fruits.pop()
console.log("After pop(): ", fruits); // After pop():  [ 'Apple', 'Banana', 'Orange', 'Pinapple' ]
console.log("Removed Fruit is: ", lastFruit); // Removed Fruit is:  Grapes

// 3. shift() - Femoves the first elements of an array.
// Syntax: array.shift()

let firstNumber = numbers.shift()
console.log("After shift: ", numbers); // After shift:  [ 2, 3, 4, 5, 10, 11 ]
console.log("Removed elements: ", firstNumber); // Removed elements:  1

// 4. unshift() - adds single/multiple elements in begening of an array.
// Syntax: array.unshift(element1,.. , elementN)

fruits.unshift("Kiwi", "Dragonfruit"); // Note: this method don't return anything.
console.log("After unshift: ", fruits); // After unshift:  [ 'Kiwi', 'Dragonfruit', 'Apple', 'Banana', 'Orange', 'Pinapple' ]

// 5. concat()- it's combine two or more arrays of same type.
// Syntax: array.concat(array1, ...., arrayN)

let combinedArray = numbers.concat([11, 22], [33, 44]);
console.log("Concatenated array: ", combinedArray);
/* Concatenated array:  [
   2,  3,  4,  5, 10,
  11, 11, 22, 33, 44
] */

// Note**-> number and string we can not concat.

// 6. slice()- extracts a section of an array.
// Syntax: array.slice(start, end)

//current value: [ 'Kiwi', 'Dragonfruit', 'Apple', 'Banana', 'Orange', 'Pinapple' ]
let exteractedArray = fruits.slice(1, 3)// this methords return array.
//let exteractedArray = fruits.slice(2, 5) // After slice:  [ 'Apple', 'Banana', 'Orange' ]
console.log("After slice: ", exteractedArray) //After slice:  [ 'Dragonfruit', 'Apple' ] // in this 3rd index will be excluded.

// 7. splice()- add/remove elements from an array (from everywhere)
// Syntax: array.splice(start, deleteCount, item1,..., itemN)

console.log("Current elements in fruits array:", fruits)
//Current elements in ruuts array: [ 'Kiwi', 'Dragonfruit', 'Apple', 'Banana', 'Orange', 'Pinapple' ]

// Example 1: only removing
let removedElemenets = fruits.splice(1, 2)
console.log("After slice(): ", fruits) // [ 'Kiwi', 'Banana', 'Orange', 'Pinapple' ]
console.log(removedElemenets); // [ 'Dragonfruit', 'Apple' ]

// Example 2: not removed but added
fruits.splice(1, 0, 'Mango', 'Papaya'); // 0 elements deleted and added two more elements
console.log("After splice(1, 0, 'Mango', 'Papaya'): ", fruits); // [ 'Kiwi', 'Mango', 'Papaya', 'Banana', 'Orange', 'Pinapple' ]

// Example 3: deleted and added
fruits.splice(1, 3, 'Cherry');
console.log(fruits); // [ 'Kiwi', 'Cherry', 'Orange', 'Pinapple' ]


// 8. indexOf()- finds the index of an element, If elements not present the it will return -1.
// Syntax: array.indexOf(searchElemen) or array.indexOf(searchElement, Starting Index)

//Example 1:
// Current value if fruits: [ 'Kiwi', 'Cherry', 'Orange', 'Pinapple' ]

let orangeIndex = fruits.indexOf("Orange");
console.log(orangeIndex); // 2

//Example 2:
let strawBerry = fruits.indexOf("Strawberry");
console.log(strawBerry); -1

// 9. includes()- return true / false, element is present of not.
let isAppleExist = fruits.includes('Apple');
console.log(isAppleExist) // false

let isCherryExist = fruits.includes('Cherry');
console.log(isCherryExist) // true

// 10. to string - converts array to string.
console.log(numbers); //[ 2, 3, 4, 5, 10, 11 ]
let numbersString = numbers.toString()
console.log(typeof(numbersString),': ', numbersString); // string :  2,3,4,5,10,11

// Important methods:++++++++++++ forEach(), map(), filetrs(), reduce(), some(), every() +++++++++++++