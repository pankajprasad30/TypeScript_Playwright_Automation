// Method overloading and constructor overloading in TypeScript.
/* 
1. Method Overloading: Defining multiple methods with the same name but different parameters 
(number or types) in a class to perform different operations.

2. Constructor Overloading: Defining multiple constructor signatures with different 
parameters in a class to initialize objects in different ways.

Note: TypeScript supports method overloading and constructor overload signatures, 
but only one actual method implementation and one constructor implementation are allowed in a class */

class Calculator
{
    // Constructor overloading.
    constructor(); // Default constructor
    constructor(a:number, b:number); // Parameterized constructor

    constructor(a?:number, b?:number)
    {
        if(a!== undefined && b!==undefined)
        {
            console.log("Sum of a & b :", (a+b));
        }
        else{
            console.log("Default construction called...")
        }
    }

    // Method overloading.

    add(a:number, b:number):number;
    add(a:number, b:number, c:number):number;

    add(a:number, b:number, c?:number):number
    {
        if(c!==undefined)
        {
            return a+b+c;
        }
        return a+b;

    }
}

// Usage
// Constructor Overloading
let calc1 = new Calculator(); // Default construction called...
let calc2 = new Calculator(10, 20); // Sum of a & b : 30

// Method overloading
console.log("Adding 2 numbers: ",calc1.add(10,30)); // Adding 2 numbers:  40
console.log("Adding 3 numbers: ",calc1.add(10,30, 10)); // Adding 3 numbers:  50

console.log("Adding 2 numbers: ",calc2.add(10,30)); // Adding 2 numbers:  40
console.log("Adding 3 numbers: ",calc2.add(10,30, 10)); // Adding 3 numbers:  50

// *********************************************************************************************
/* 
Class : A class is a blueprint or template used to create objects. 
It contains properties (variables) and methods (functions) that define the object's data and behaviour.

Main Points:
- class keyword is used to create a class.
- Properties store data, and methods define behaviour.
- constructor() initializes object properties.
- new keyword is used to create an object.
- Class names should start with a capital letter (PascalCase). */

// Class is a blueprint for creating objects.
class Student {

    // Properties
    name: string = "John";
    age: number = 25;

    // Method
    getDetails(): string {
        return `${this.name} is ${this.age} years old`;
    }
}

// Creating an object
let student = new Student();

// Calling method
console.log(student.getDetails());

// Output: John is 25 years old


// Constructor initializes object properties.
class Employee {

    // Properties
    name: string;
    salary: number;

    // Constructor
    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }

    // Method
    getDetails(): string {
        return `${this.name} earns ${this.salary}`;
    }
}

// Creating objects
let emp1 = new Employee("John", 50000);
let emp2 = new Employee("David", 60000);

// Calling methods
console.log(emp1.getDetails());
console.log(emp2.getDetails());

// Output:
// John earns 50000
// David earns 60000