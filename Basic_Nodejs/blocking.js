const crypto = require("node:crypto");


console.log("Hello! Akram");

var a = 111;
var b = 223;

// Synch function, it will block THE MAIN THREAD: DON'T USE IT
crypto.pbkdf2Sync("password", "salt", 50000000, 50, "sha512");
console.log("Key is generated for sync: ");

// Async function, it might be took some time to execute the task
crypto.pbkdf2("password", "salt", 500000, 50, "sha512", (err, key) =>{
    console.log("Key is generated: ");
});

function multiplyFun(x, y){
    const ans = a * b;
    return ans;
}

var c = multiplyFun(a, b);
console.log("Multiplication ans is: ", c);



