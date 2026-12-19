/* 
String - Text value or a comination of characters.
1. Single Quote- String Literal ('SingleQuote')
2. Double Quote- String Literal ("DoubleQuote")
3. backtick(``) - String template - `When we try to use a string variable inside another string value ${variable}`

Index starts with 0
" " or ' ' or `` (backtick)
*/

// Declaration of strings.

let str1:string = 'This is a string with single quote';
let str2:string = "This is a string with double quote";
let str3:string = `This is a string with backtick quote`;

// How to use Template Literals (Backticks)
let num:number = 10;
console.log("Number is: ", num); // 10 
console.log(`Number is: ${num}`); // 10 // ${num} embeds the variable value inside the string.

// String methods:

let str:string = "Hello, TypeScript!";

// 1. length- find the length of string (How many number of characters)
console.log("Length of string: ", str.length); // Length of string:  18

// 2. toUperCase() & toLowerCase()
console.log("Upper case: ", str.toUpperCase()); // Upper case:  HELLO, TYPESCRIPT!
console.log("Lower case: ", str.toLowerCase()); // Lower case:  hello, typescript!

//3. chatAt(index) & indexOf(string)
console.log("Character at 1st index: ", str.charAt(1)); // 1
console.log("Index of type: ", str.indexOf("Type")); // 7 

//4. substring()
console.log(str.substring(1, 4)); // ell // starting index and ending index(last one will be excluded)


//5. includes(): return true or false & String value is case sensitive.
console.log(str.includes("abc")); // false
console.log(str.includes("Hello")); // true
console.log(str.includes("!")); // true

//6. startsWith() & endsWith() -- both methods return boolean value
console.log(str.startsWith("Hello")); // true
console.log(str.endsWith("!")); // true
console.log(str.endsWith("Script")); // false

//7. replace()
console.log(str.replace("TypeScript", "Pankaj")); // Hello, Pankaj!

//8. split()- break the string into multiple parts based on the delimiter, returns an array.
// Note*--> A delimiter can be a space, comma, hyphen, or any other character.
let words:string[] = str.split(" "); 
console.log(words); // [ 'Hello,', 'TypeScript!' ]

// "Hello, TypeScript!"
let wordss:string[] = str.split(","); 
console.log(wordss); // [ 'Hello', ' TypeScript!' ]

let wordsss:string[] = str.split("S"); 
console.log(wordsss); // [ 'Hello, Type', 'cript!' ]
console.log(wordsss[0]) // Hello, Type

// Another example:
let myString:string = "pankaj@gmail.com, abcd"
let arr:string[] = myString.split(",");
console.log("E-Mail: ", arr[0]) // pankaj@gmail.com
console.log("Password: ", arr[1]) // abcd

//8. trim(), trimStart(), trimEnd()
// trim(): remove space begening and end.
// trimStart(): remove space begening
// trimEnd(): remove space end

myString = "  Welcome to TypeScript       ";
console.log(myString); //   Welcome to TypeScript       
console.log(myString.trim()); // Welcome to TypeScript --> All space are femoved from begening and end.
console.log(myString.trimStart()); //Welcome to TypeScript       
console.log(myString.trimEnd()); //  Welcome to TypeScript

// 10. concat()- It will joing the string.
let myString1:string = "Welcome";
let myString2:string = "Pankaj";
let myString3:string = "Prasad";
console.log(myString1.concat(myString2).concat(myString3)); // WelcomePankajPrasad

console.log("Pankaj".concat("Prasad")) //PankajPrasad

// Concept of string immutability

console.log(num) // 10

let result:number = num + 10;
console.log(result); // 20
console.log(num) // 10
// Since my above addition original value is not impact, it is called immutability.
// Note*-> string is also immutable.

console.log(myString3); // Prasad // Original value is not changed by concat operation.

// Multiline string- only possible via backtick.
// For example:
console.log(`Hello Pankaj, 
    How are you ? `);
/* 
Hello Pankaj, 
    How are you ? 
*/