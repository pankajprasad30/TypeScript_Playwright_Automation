// Example 1:
export let appName = "Calculator";

// Example 2:
export function Add(a:number, b:number):number
{
    return a+b;
}

// Example 3:
export class Format
{
    static toUpper(str:string):string
    {
        return str.toUpperCase();
    }
}

// Once we have used the keyword called as export it becomes module.
// Module conatins reusable methods, function, class.