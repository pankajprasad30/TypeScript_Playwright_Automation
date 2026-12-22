/*import { appName } from "./Module";
import { Add } from "./Module";
import { Format } from "./Module";*/

// Single import
import { appName, Add, Format } from "./Module";

console.log(appName); // Calculator

console.log(Add(10, 20)); // 30

console.log(Format.toUpper("pankaj")); // PANKAJ