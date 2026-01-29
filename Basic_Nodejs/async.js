const fs = require("node:fs");
const https = require("https");

console.log("Hello! Akram");

var a = 111;
var b = 222;

// synchronous function
fs.readFileSync("./file.text", "utf8");
console.log(" ");

https.get("https://dummyjson.com/product/1", (res) => {
    console.log("Fetched data Successfuly");
})

setTimeout(() => {
    console.log("setTimeout called after 5 second")
}, 5000);

// asynchrouns funciton
fs.readFile("./file.text", "utf8", (err, data)=>{
    console.log("File Data: ", data);
})
