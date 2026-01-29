import { additoin } from "../Opreations/addition.js";
import { substraction } from "../Opreations/minus.js";
import { calculateMultiply } from "../Opreations/multiply.js";
import {data} from "./data.json"
// import { additoin, substraction, calculateMultiply } from "./Opreations";



var a = 10;
var b = 23;
calculateMultiply(a, b);
additoin(a, b)
substraction(a, b)
console.log(data);






















// /* Notes: Module protectes their variables and function from leaking */

// console.log("I'm form Sum Module")
// var p = "Hello World";

// z = "Akram" // in "type": "moudle" this will be occur an error, it say: nod define


// function calculateSum(a, b){
//     const sum = a + b;

//     console.log("Here is the Sum of a and b: ", sum);
// }
// // console.log(module.exports) // this is an empty object over here
// // it is neccessary to exports
// module.exports = { p, calculateSum };

// console.log(module.exports) // this is an object over here, and its give result
