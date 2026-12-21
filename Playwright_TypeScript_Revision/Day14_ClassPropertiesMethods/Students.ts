/* 
Class, Read Only Properties, Optional Properties, Static Properties and Methods in TypeScript.
1. Class- 
2. Read Only Properties- 
3. Optional Properties- 
4. Static Properties and Methods in TypeScript.
-> a) Static properties/methods are common/shared across all the objects.
-> b) Static properties/methods can be accessed through class name directly.
-> c) Static properties/methods can modified using any object.
-> d) We cannot use this for static properties, instead we can class name.

*/

// Note: Class names should start with an uppercase letter. Use PascalCase when naming classes.
// class contains properties and methods.
class Student 
{
    // Properties
    readonly studentId:number; // Read-only property (can only be assigned once, inside constructor)
    name:string; // Regular property
    email?:string; // Optional property (can be undefined)
    static schoolName:string = "Greenwood High School" // Static variable shared all instances / Objects

    //Consdructor-> to assign the data into the properties.
    constructor(sid:number, sname:string, semail?:string)
    {
        this.studentId = sid;
        this.name = sname;
        this.email = semail; // If you dont pass enamil then it is undefined.
    }

    // Methods
    displayInfo():void
    {
        console.log("Student ID: ", this.studentId);
        console.log("Student Name: ", this.studentId);
        if(this.email)
        {
            console.log("Student Email ID: ", this.email);
        }
        else{
            console.log("Email ID is not provided: ", this.email);
        } 
        console.log("School name: ", Student.schoolName )// access static property using Student (Class name)
    }

    static changeSchoolName(newName:string):void
    {
        Student.schoolName = newName;
    }
}
//Usage- Object creation
let s1 = new Student(101, "Pankaj");
let s2 = new Student(201, "Prasad", "xyz@gmail.com")
// Display student info
s1.displayInfo();
/* Student ID:  101
Student Name:  101
Email ID is not provided:  undefined 
School name:  Greenwood High School */
s2.displayInfo();
/* Student ID:  201
Student Name:  201
Student Email ID:  xyz@gmail.com
School name:  Greenwood High School */

// Change the scool name using static method.
Student.changeSchoolName("Pankaj Academy");
s1.displayInfo(); 
/* Student ID:  101
Student Name:  101
Email ID is not provided:  undefined
School name:  Pankaj Academy */
s2.displayInfo(); 
/* Student ID:  201
Student Name:  201
Student Email ID:  xyz@gmail.com
School name:  Pankaj Academy */



// Try to modify the sid of s1 object.
// s1.studentId = 111; // Error: Cannot assign to 'studentId' because it is a read-only property.
// s1.name = "Neha";

