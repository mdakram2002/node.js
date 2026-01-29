const a = 100;
fs = require("fs");

setImmediate(() => console.log("setImmediate called"));

fs.readFile("./file.text", "utf8", ()=>{
    console.log("File reading CB");
})

setTimeout(()=> console.log("setTimeout called"));

function printA(){
    console.log("a = ", a);
}
printA();
console.log("The last line of the Event file");

// output:
/*
    a =  100
    The last line of the Event file
    setTimeout called
    setImmediate called
    File reading CB
*/