/* 
Important methods:++++++++++++ forEach(), map(), filter(), reduce(), some(), every() +++++++++++++
tsx ArrayAdvanceMethods.ts

1. ForEach()- Execute a function once for each array element.
It takes function as parameter.

Syntax: array.forEach(function(currentValue, index, array){})

currentValue- The current element being processed in the array.
index(optional)- The index of the current element being processed in the array.
array(optional)- The array the current element belongs to.
*/

// Example 1: Get index of all the fruites along with the value using for..in loop.
let fruits:string[] = ['Apple', 'Banana', 'Orange', 'Pinapple', 'Grapes'];

console.log("Printing fruits along with index using loop.....");
for(let i in fruits)
{
    console.log(i, fruits[i])
}

// Example 2: Get index of all the fruites along with the value using forEach() method.
console.log("Printing fruits along with index using forEach() method.....");

fruits.forEach(function(element, index){
    console.log(`${index} ${element}`)
})

// Using arrow function
fruits.forEach((element, index)=>{
    console.log(`${index} ${element}`)
})

// convert to upper case.
fruits.forEach((element)=>{
    console.log(element.toUpperCase())
})

/* 
2. map()- Creates a new array with the result of calling the function on every element of an array.
It takes function as parameter.
Return the same number of elements that we have in original array.

Syntax: array.map(function(currentValue, index, array))
*/

// Example 3: Get square of all the numbers in an array. Ex:[1, 2, 3] the result should be[1, 4, 9]

let numbers:number[] = [1, 2, 3, 4, 5];

let squareNumbers = numbers.map(function(element){
    return(element * element);
})
console.log("Squared number: ", squareNumbers); // Squared number:  [ 1, 4, 9, 16, 25 ]
console.log("Original number: ", numbers); // Original number:  [ 1, 2, 3, 4, 5 ]

// Double earch number [1, 2, 3, 4] -> [2, 4, 6, 8] using arrow function.
/* let doublesValues = numbers.map ((element)=>{
    return (element*2)
}) */

//Note*-> When inside 'arrow function' we have single return type then '{}' & 'return' statement are optional.
let doublesValues = numbers.map ((element)=>(element*2))
console.log(doublesValues); //[ 2, 4, 6, 8, 10 ]

/* 
3. filter()-> Creates a new array with the elements that pass/satisfy the function.
It takes function as parameter.
Return either same or fewer number of elements compared to original array.
*/

// Example 1: get the only even number in an array.
let evenNumbers = numbers.filter((num)=>(num%2==0))
console.log(evenNumbers); // [ 2, 4 ]

// Example 2: get the only number dreater than 3.
let graterThan = numbers.filter((num)=> num>3)
console.log(graterThan) // [ 4, 5 ]

/* 
4. reduce()-> Applies a function on every element of an array and return a single value.

Synatx: array.reduce(function(accumulator, currentValue, index, array){})

Accumulator - the accumulator value from previous iteration.
currentValue- the current element being processed.

*/

// Example: Get the total(sum) of all the elements in an array.
let total=0;

for(let i=0; i<numbers.length; i++)
{
    total = total + numbers[i];
}
console.log("Sum of all the numpers: ", total); //Sum of all the numpers:  15

// Using reduced method.
let reduceResult = numbers.reduce((total, element)=> {
    return (total+element);
},0) // Here 0 is default value of accumulator
// in sigle line we can also write:
//let reduceResult = numbers.reduce((total, element)=> (total+element),0);
console.log("Sum of all the numpers: ",reduceResult); // Sum of all the numpers:  15


/* 
5. some()- checks if any element statisfied a condition.
// Return true if a lest one element passes the condition, else false.

syntax: array.some(function(currentValue, index, array))
*/

// Example 1: Check if array contains any negative numbers of not.
let hasNegative = numbers.some((element)=>element < 0);
console.log(hasNegative); // false

// Example 2: Check if array contains posive numbers of not.
let hasPositive = numbers.some((element)=>element > 0);
console.log(hasPositive); // true

/* 
6. every()- checks if all element statisfy a condition.
Return true is all elements pass the condition, else false.

syntax: array.every(function(currentValue, index, array))
*/

//Example 1: All numbers are even or not.
let allEven = numbers.every((element)=> element%2 == 0);
console.log(allEven); //false

//Example 2: All numbers should be greater than 1.
let allGreaterThanOne = numbers.every((element)=> element>=1);
console.log(allGreaterThanOne); //true