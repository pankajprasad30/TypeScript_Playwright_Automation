// super() - used to invode immediate parent class constructor
// super() - used to invoke immediate class method.
// super() - can not be used to invoke parent class property.

class Parent
{
    num:number = 10;

    constructor()
    {
        console.log("This is parent class constructior..");
    }
    display()
    {
        console.log("This is display() method from parent class..");
    }
}

class Child extends Parent
{
    num:number = 20;// property overriding

    constructor()
    {
        super(); // invode the parent class constructor (must be called)
        console.log("This is child class constructior..");
    }
    show()
    {
       // console.log(super.num); // Parent num // TS doesn't support super.num to access parent class properties.
        console.log(this.num);
        console.log("This is show() method from child class..")
    }
    // Overrided method.
    display()
    {
        super.display();// this will invoke parent class method.
        console.log("This is display() method from child class..")
    }
}

let c1 = new Child();
// This is parent class constructior..
// This is child class constructior..
c1.show(); 
// 20
// This is show() method from child class..
c1.display();
// This is display() method from parent class..
// This is display() method from child class..