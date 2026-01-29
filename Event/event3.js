const a = 100;
fs = require("fs");

 
setImmediate(() => console.log("setImmediate called"));

Promise.resolve("Promise").then(console.log);

fs.readFile("./file.text", "utf8", () => {

    setTimeout(() => console.log("2 setTimeout called"), 0);
    process.nextTick(() => console.log("2 process.nextTick"))
    setImmediate(() => console.log("2 setImmediate called"));

    console.log("File reading CB");
})

setTimeout(() => console.log("setTimeout called"), 0);

process.nextTick(() => console.log("process.nextTick"))

function printA() {
    console.log("a = ", a);
}
printA();
console.log("The last line of the Event file");

// output:
/*
    a =  100
    The last line of the Event file
    process.nextTick
    Promise
    setTimeout called
    setImmediate called
    File reading CB
    2 process.nextTick
    2 setImmediate called
    2 setTimeout called
*/