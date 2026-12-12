// break : Whenever i value is 5 then exit from looo.

for(let i:number = 1; i<=10; i++)
{
    console.log(i) // 1 to 5
    if(i==5)
    {
        break;
    }
    //console.log(i) // 1 to 4
}
// tsx Brak_ContinueStatements.ts

console.log("*********Continue************")

// continue : Skips the current iteration and continues with the next iteration.

for(let i:number = 1; i<=10; i++)
{
    //console.log(i) // 1 to 10
    if(i==5)
    {
        continue;
    }
    console.log(i) // Prints 1 to 10, but skips 5
}

for(let i:number = 1; i<=10; i++)
{
    //console.log(i) // 1 to 10
    if(i==5 || i==3 || i==7) //Note ||(or) need to used not &&(and).
    {
        continue;
    }
    console.log(i) // Prints 1 to 10, but skips 5, 3, 7
}


/* 
Note**:
In file name & is not allowed. Error msg:
At line:1 char:9
+ tsx Brak&ContinueStatements.ts
+         ~
The ampersand (&) character is not allowed. The & operator is reserved for future use; wrap an ampersand in double quotation marks ("&") to 
pass it as part of a string.
    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : AmpersandNotAllowed
*/

/* 
Conclusion
-> Use while when you want to check the condition before execution. 
-> Use do-while when you need the loop to run at least once. 
-> Use for when you know how many times the loop should run. 
-> Use break to stop a loop early. Use continue to skip an iteration and proceed to the next one.
*/