/* 
Access Modifiers:
Used to control the visibility of class members (properties and methods): 

Modifier                      Description 
public                        Accessible from anywhere (default)
private                       Accessible only within the same class
protected                     Accessible in the class and its subclasses

*/

// Parent class
class Person
{
    public name:string; // accessible anywhere
    protected age:number; // accessible within the class and it's subclass
    private ssn:number;// only within the same class

    constructor(name:string, age:number, ssn:number)
    {
        this.name = name;
        this.age = age;
        this.ssn = ssn;
    }

    displayInfo()
    {
        console.log("Name: ", this.name);
        console.log("Age: ", this.age);
        console.log("SSN: ", this.ssn);
    }
}

class Employee extends Person
{
    private employeeID:number;

    constructor(name:string, age:number, ssn: number, employeeID:number)
    {
        super(name,age,ssn);
        this.employeeID = employeeID;
    }

    showEmployeeDetails()
    {
        console.log(this.name); // public-accessible
        console.log(this.age);// protected can be accesible here
        //console.log(this.ssn); // Not accesible since its private
        console.log(this.employeeID); // private but still we can access it since its inside the same class.
    }

}
let emp = new Employee("Pankaj", 39, 123, 786184);
emp.displayInfo();
//Name:  Pankaj
//Age:  39
//SSN:  123

emp.showEmployeeDetails();
//Pankaj
//39
//786184

/* console.log(emp.name); // Accesible
console.log(emp.age); // Not accessible
console.log(emp.ssn); // Not accessible
console.log(emp.employeeID); // Not accessible */