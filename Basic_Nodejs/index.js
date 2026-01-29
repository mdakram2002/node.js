
const obj = require("./sum");
const { p, calculateSum } = require("./sum")
require("./app");

var x = "Akram Shaikh";
console.log(x);



var a = 20;
var b = 33;

// console.log(b + c);
calculateSum(a, b);
console.log(p)

console.log(global);
console.log(this);


console.log(globalThis);
console.log(global === globalThis);
