/* 
Inheritance:
Definition: Inheritance is an OOP concept in which one class (child/derived class) 
inherits the properties and methods of another class (parent/base class) using the extends keyword.

It helps in code reusability and avoids code duplication.

1. Types of Inheritance
There are five commonly discussed types of inheritance in OOP:

Type	                         Definition
1. Single Inheritance	         One child class inherits from one parent class.
2. Multilevel Inheritance	     A class inherits from a child class, forming a chain of inheritance.
3. Hierarchical Inheritance      Multiple child classes inherit from the same parent class.
4. Multiple Inheritance	         One child class inherits from two or more parent classes.
5. Hybrid Inheritance	         A combination of two or more types of inheritance.

2. Important Note in TypeScript
TypeScript supports:
- Single Inheritance
- Multilevel Inheritance
- Hierarchical Inheritance

Important: TypeScript does not support multiple inheritance through classes. 
However, similar functionality can be achieved using interfaces and multiple interface implementation (implements).
*/

// A-- Properties + Methods (Parent class/Base Class/Super Class)
// B-- extends A-- Properties + Methods (Child Class/ Derived Class/ Sub Class)

// Parent class
class Car
{
    // Called as properties.
    name:string;
    color:string;
    model:string;

    // constructor will assigned data into properties.
    constructor(name:string, color:string, model:string)
    {
        this.name = name;
        this.color =color;
        this.model = model;

    }

    // Methods
    start()
    {
        console.log("Car started...")
    }

    stop()
    {
        console.log("Car stopped...")
    }

    displayInformation()
    {
        console.log(`Name:${this.name}, Color:${this.color}, Model:${this.model}`)
    }
}

// Child class
class Honda extends Car
{
    year:number;
    
    // If a child class has its own constructor, we must call super()
    // before accessing 'this'. Pass the required parent class constructor
    // parameters to super(), and initialize the child class properties separately.
    constructor(name:string, color:string, model:string, year:number)
    {
        super(name,color,model)
        this.year = year;
    }

    // Method overriding concept, Signature is same but implementation is different.
    // Method Overriding: When a child class defines its own version of a method already present-
    // - in the parent class, it is called method overriding.
    start()
    {
        console.log("Hona started...")
    }
    yom()
    {
        //console.log(`Year of manufacture: ${this.year}`)
        console.log(`Name:${this.name}, Color:${this.color}, Mode:${this.model}, Year of manufacture:${this.year}`)

    }
}

// Child class-Maruti
class Maruti extends Car
{
    year:number;
    
    constructor(name:string, color:string, model:string, year:number)
    {
        super(name,color,model)
        this.year = year;
    }

    start()
    {
        console.log("Maruti started...")
    }
    yom()
    {
        //console.log(`Year of manufacture: ${this.year}`)
        console.log(`Name:${this.name}, Color:${this.color}, Model:${this.model}, Year of manufacture:${this.year}`);

    }
}

// Usage
// Create Hona Object

let honda = new Honda("Honda","Black","Top Model", 2027);
console.log(honda.name);
console.log(honda.color);
console.log(honda.model);
console.log(honda.year);
/* 
Honda
Black
Top Model
2027 
*/

honda.start(); //Hona started...// Called child class method(Overrided)
honda.displayInformation(); // Name:Honda, Color:Black, Model:Top Model // Parent Class
honda.stop();// Car stopped...// Parent class
honda.yom();// Name:Honda, Color:Black, Mode:Top Model, Year of manufacture:2027 // Child class

// Create Maruti Object
let maruti = new Maruti("Maruti","Maroon","Top Model", 1999);
maruti.start(); // Maruti started...// Over rided method // from child class
maruti.displayInformation();// Name:Maruti, Color:Maroon, Model:Top Model 
maruti.stop(); // Car stopped...// Parent class
maruti.yom(); // Name:Maruti, Color:Maroon, Model:Top Model, Year of manufacture:1999

// Parent class variable is holding child class object
let car:Car = new Honda("Honda","Black","Top Model", 2027);
car.displayInformation(); // Name:Honda, Color:Black, Model:Top Model
car.start(); // Hona started...

// car.yom(); // It's not accessible since its belong to child class not parent class.