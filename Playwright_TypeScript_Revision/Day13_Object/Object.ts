/* 
TypeScript objects:

What is an Object?
An object contains variables and methods.It is collection of key and value pairs.
It contains:
• Properties (variables) – e.g., name, age, salary
• Methods (functions) – e.g., getDetails(), setDetails()
Objects represent real-world entities like Employee, Student, Product, etc.

Example: Employee

let employee = {
name: "John",
salary: 50000,
job: "Engineer",
getDetails: function () 
{
return `${this.name} is a ${this.job} earning ${this.salary}`;
}
};

Accessing properties:
• Dot notation → employee.name
• Bracket notation → employee["name"]

Modifying:
employee.job = "Manager";

Different Ways to Create Objects in TS/JS
1. Using object type (JS/TS)- Directly define the values for variable.
2. Inline Type Object (TS)- We also define the dataype of the keys.
3. Using type aliases (TS)
4. Using Classes (JS/TS)- JavaScript Classes were introduced in ES6 (ECMAScript 2015).
*/

// 1. Using object type (JS/TS)- Directly define the values for variable.
// The TypeScript 'object' type represents all values that are not in primitive types.
// Non-Primitive Data Types: Data types that can store multiple values or different types of data are called non-primitive data types.
// e.g Onject, Arrays, Function, Class instances.

let employe:object = 
{
    Name:"Pankaj",
    Age: 39,
    Salary: 200000,
    Job: "QA Engineer"
} 
// Note*-> When we use object keywords only key value pairs are allowed.Methods are not allowed.
// Note**-> Without mentioning object by default it will be consided as object and also methods are allowed.

let employee = 
{
    Name:"Pankaj",
    Age: 39,
    Salary: 200000,
    Job: "QA Engineer",

    getDetails:function(){
        console.log(this.Name,this.Age,this.Salary, this.Job)
    }
};
// accessing object - approch 1 (using . notation)
console.log(employee.Name, employee.Salary, employee.Job); // Pankaj 200000 QA Engineer

employee.getDetails(); // Pankaj 39 200000 QA Engineer
console.log(typeof employee); // object

// accessing object - approch 2 (using bracket annotation)
console.log(employee["Name"], employee["Salary"], employee["Job"]); // Pankaj 39 200000 QA Engineer
employee["getDetails"](); // Pankaj 39 200000 QA Engineer
// Note to call function via bracket parentheses is required.

// Modify the value in object
employee.Job = "Manager";
console.log("Modified job is :", employee.Job);

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// 2. Inline Type Object (TS)- We also define the dataype of the keys.
let student:
{
    name:string,
    age:number,
    grade:string,
    getSummary: ()=> string
} = 
{
    name:"Pankaj",
    age:39,
    grade:"A",
    getSummary:function()
    {
        return `${this.name} is ${this.age} years old and scored grade ${this.grade}` 
    },
}
console.log(student.getSummary()) // Pankaj is 39 years old and scored grade A
// Disadvantage: For every new student, we need to write the same object structure again.

let student1: 
{
    name:string,
    age:number,
    grade:string,
    getSummary: () =>string 
} = 
{
    name:"John",
    age:34,
    grade: "B",
    getSummary:function(){
        return `${this.name} is ${this.age} years old and scored grade ${this.grade}`
    }
}
console.log(student1.getSummary()); // John is 34 years old and scored grade B

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//3. Using type aliases (TS): This allows creating a name for an existing type.

// Example 1:
type product =
{
    name:string,
    price:number,
    getInfo: ()=> string
}

let book1:product=
{
    name:"Learn TypeScript",
    price: 10000,
    getInfo: function()
    {
        return `${this.name} cost ${this.price}`
    }
}
let book2:product=
{
    name:"Learn Python",
    price: 9000,
    getInfo: function()
    {
        return `${this.name} cost ${this.price}`
    }
}
console.log(book1.getInfo());// Learn TypeScript cost 10000
console.log(book2.getInfo());// Learn Python cost 9000

// Example 2: Intersection type.
type personal = {name:string, age:number};
type contacts = {email:string, phone: number};

type candidate = personal & contacts &
{
    getContactInfo:()=> string;
}

let cand:candidate = {
    name:"Darshika",
    age:4,
    email:"abc@gmail.com",
    phone: 2312313,
    getContactInfo:function() {
        return `${this.name} can be contacted at ${this.email} or ${this.phone}`   
    },
}
console.log(cand.getContactInfo()); // Darshika can be contacted at abc@gmail.com or 2312313


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// 4. Using Classes (JS/TS)- JavaScript Classes were introduced in ES6 (ECMAScript 2015).
// What is class: A class is a blueprint or template used to create objects. 
// It contains properties (variables) and methods (functions).

class Person {
    ssn:string;
    firstName:string;
    lastName: string

constructor(ssn:string, firstName:string, lastName:string)
{
    this.ssn = ssn;
    this.firstName = firstName;
    this.lastName = lastName;
}
/* Constructor:
- A constructor never returns any value.
- It is automatically called when an object of the class is created.
- It is used to initialize the object's properties. */

getFullName(): string{
    return `${this.firstName} ${this.lastName}`
}
getDetails(): string {
    return `ssn: ${this.ssn}, Name: ${this.getFullName()}` // Note*-> Imp: add parentheses () after getFullName.
}
}

// how to create object with the help of new keyword.
let person1 = new Person('312312', 'Pankaj', "Prasad");
console.log(person1.getDetails()); // ssn: 312312, Name: Pankaj Prasad

let person2 = new Person('222222', 'Rajesh', "Mishra");
console.log(person2.getDetails()); // ssn: 222222, Name: Rajesh Mishra
