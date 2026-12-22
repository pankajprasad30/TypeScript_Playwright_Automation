/* 
What is an Interface?
An interface in TypeScript is a way to define the structure of an object. 
It tells the compiler what properties and types an object should have. It's like a blueprint for objects.

Interfaces help in:
• Ensuring type safety
• Making code more readable and maintainable
• Supporting object-oriented programming

Abstract method: We have only signature of the method wihout implementation.

Syntax:

interface InterfaceName 
{
property1: type;
property2: type;
}

1. Regular properties
2. Optional properties
3. Readonly properties & function types
4. Extending interfaces
5. Class implementation interface
*/

//1. Regular properties
// Example 1: Basic interface
interface Person
{
    name:string;
    age:number;
}
let student:Person =
{
    name:"Pankaj",
    age:39
}
console.log(student.name); //Pankaj
console.log(student.age); // 39

// 2. Optional properties
// Example 2: Optional properties (?)

interface Employee
{
    eid: number;
    ename:string;
    edepartment?:string; // Optional property
}
let emp:Employee =
{
    eid : 121,
    ename: "Prasad",
} 
let emp1:Employee =
{
    eid : 122,
    ename: "Rahul",
    edepartment:"Medical"
} 
console.log(emp.ename, emp.eid, emp.edepartment); // Prasad 121 undefined
console.log(emp1.ename, emp1.eid, emp1.edepartment); // Rahul 122 Medical


// 3. Readonly properties & function types
// Example 3: Readonly properties (readonly to prevent modification) & function type
interface Book
{
    title:string;
    readonly isbn:string;

    display():void;
}

let b1:Book =
{
    title:"Lear Playwright",
    isbn:"123-ABC",

    display()
    {
        console.log("Title & ISBN:", b1.title, b1.isbn)
    }
}
console.log(b1.title);
console.log(b1.isbn);
b1.display();
/* Lear Playwright
123-ABC
Title & ISBN: Lear Playwright 123-ABC */

console.log("***After Changing Values***")
b1.title="Learn Typescript"
console.log("After changing title:", b1.title)// After changing title: Learn Typescript

//b1.isbn="Learn Typescript" // Error: Cannot assign to 'isbn' because it is a read-only property.


// 4. Extending interfaces
// Example 4: Extending interfaces (Interface in applicable)

// Parent interface
interface Animal
{
    name:string;
}

//child interface
interface Dog extends Animal
{
    color:string;
}

// Implementation of child interface
let myDoc:Dog = 
{
    name:"Buddy",
    color:"Black",
}

console.log(myDoc.name, myDoc.color); // Buddy Black

// Example 5:
/* 
Important concept:
1. class can extends another class.
2. interface can exters abother interface.

3. class can implement interface

Important Concepts: Class and Interface Inheritance
Scenario	                                Allowed?	           Syntax
1. Class extends another class	             Yes	               class B extends A
2. Interface extends another interface	     Yes	               interface B extends A
3. Interface extends a class	             Yes	               interface B extends A
4. Class extends an interface	             No	                   Not allowed
5. Class implements an interface	         Yes
6. Interface implements a class	             No
7. Interface implements another interface	 No
*/

interface Vehicle
{
    name:string;
    sound():void;// Abstract method
}
class Car implements Vehicle
{
    name:string; // Property declaration is mandatory // inherited from interface Vehicle
    color:string; // property belongs to Car
    
    constructor(name:string, color:string)
    {
        this.name = name;
        this.color = color;
    }

    sound()// abstract method implementation is mandatory
    {
        console.log("Vroom Vroom!")
    }
}
let personalCar = new Car("XUV-7X0", "Black");
console.log(personalCar.name); // XUV-7X0
console.log(personalCar.color); // Black
personalCar.sound(); // Vroom Vroom!








