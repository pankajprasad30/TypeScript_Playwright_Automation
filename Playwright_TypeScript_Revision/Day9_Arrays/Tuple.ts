/* 
--> Tuple:
-> A tuple is fixed-length array where each elements has a specific type.
-> It helps in storing mutiple fields of different data tpes together.
*/

// Example 1: tuple with 2 values.
let person:[string, number] = ["Pankaj", 1986];

console.log(person[0]); // Pankaj
console.log(person[1]); // 1986
console.log(person); // [ 'Pankaj', 1986 ]

// Example 2: tuple with multiple values.
let user:[number, string, boolean, number, string] = [39, 'Pankaj', true, 1986, 'Prasad' ];
console.log(user); // [ 39, 'Pankaj', true, 1986, 'Prasad' ]


// Example 3: Iterating over tuple using traditional for loop.
console.log("******* using traditional for loop********")
for(let i=0; i<user.length; i++)
{
    console.log(user[i]);
}

// Example 4: Iterating over tuple using for..in loop.
console.log("******* using for...in loop********")
for(let i in user)
{
    console.log(user[i]);
}

// Example 5: Iterating over tuple using for..of loop.
for(let value of user)
{
    console.log(value);
}

// Example 5: Tuple of arrays (Array of Tuple)
let students:[string,number][] = [['Pankaj', 39], ['Prasad', 24], ['Darshika', 4]]

console.log(students.length); // 3
console.log(students); // [ [ 'Pankaj', 39 ], [ 'Prasad', 24 ], [ 'Darshika', 4 ] ]
console.log(students[0]); // [ 'Pankaj', 39 ]
console.log(students[0][1]); // 39