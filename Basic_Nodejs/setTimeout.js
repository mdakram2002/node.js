console.log("Hello! Akram");

var a = 111;
var b = 223;

// This callstack woll only be pushed to cell stack in v8 engine once the call stack is empty
setTimeout(()=>{
    console.log("Call immediatly to DSP Siraj");
}, 0);

setTimeout(()=>{
    console.log("Call to DSP Siraj");
}, 5000);

function multiplyFun(x, y){
    const ans = a * b;
    return ans;
}

var c = multiplyFun(a, b);
console.log("Multiplication of a and b is: ", c);

