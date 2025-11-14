// ==================================

// 0.1) Write a simple function statement called sayHello 
//      that logs "Hello World" when called. Call the function.

function sayHello() {
    console.log("Hello World");
}
sayHello();

// 0.2) Write a function statement called addTwoNumbers that 
//      takes two numbers and logs their sum. Call it with (3, 4).

function addTwoNumbers(num1, num2) {
    const sum = num1 + num2;
    console.log(sum)
}
addTwoNumbers(3, 4);


// 0.3) Write a function statement called favoriteColor that 
//      accepts one parameter (color) and logs "My favorite color is X".

function favoriteColor(c) {
    return c = Blue;       
}
console.log("My favorite color is blue");

// 0.4) Create a function called double that accepts a number and 
//      returns that number multiplied by 2. Save the result to a variable and log it.

function double(number) {
    return number * 2;
}
console.log(double(8));

// ================= Function Expressions =================

// 1) Write a function expression stored in a variable called addNumbers 
//    that returns the sum of two numbers. Call it with (5, 7).

const addNumbers = function (a, b) {
    return a + b;
}
console.log(addNumbers(5, 7));

// 2) Convert this function statement into a function expression:
   
let greet = function(name) {
       return "Hello, " + name;
   }
console.log(greet("De"));

// const greet = function(name) {
//     return "Hello," + name;
// }; 

// 3) Why does this code throw an error? Fix it. 
// console.log was at the beginning of the expression
  
   let square = function(num) {
       return num * num;
   };
   console.log(square(4));

// ================= Synchronous Callbacks =================

// 4) Write a function called doTwice that takes a callback function 
//    and calls it two times.

function doTwice(fn){
    fn();
    fn();
}
doTwice(() => console.log("Peace"));

// 5) Write a function called customLog that accepts a string and a callback. 
//    The callback should decide HOW the string is logged (uppercase, lowercase, etc.).

function customLog(inputString, transformCallback) {
    const transformedString = transformCallback(inputString);
    console.log(transformedString);
}
const toUpperCaseCallback = (str) => {
    return str.toUpperCase();
};
const toLowerCaseCallback = (str) => {
    return str.toLowerCase();
};
const reverseStringCallback = (str) => {
    return str.split('').reverse().join('');
};

console.log("--- Original string: Great Day! ---");
customLog("Great Day", toUpperCaseCallback);
customLog("Great Day",  toLowerCaseCallback);
customLog("Great Day", reverseStringCallback);


// ================= Asynchronous Callbacks =================

// 6) Use setTimeout to log "This shows after 2 seconds" with an arrow function.

setTimeout(() => {
    console.log("This show after 2 seconds");
}, 2000);

// 7) Write a function that logs the numbers 1 through 5 using setInterval. 
//    Stop the interval after 5 seconds.

function logNumbersWithInterval() {
    let count = 1;
    const intervalid = setInterval(() => {
    console.log(count);
    count++
    if (count > 5) {
        clearInterval(intervalid);
    }
 },1000);

 setTimeout(() => {
    clearInterval(intervalid);
    console.log("Interval stopped after 5 seconds.");
 },5000);
}

logNumbersWithInterval();

// 8) Debug: What’s wrong with this code?
//    setTimeout(console.log("Runs later"), 2000);

// setTimeout must be a funtion

// ================= Arrow Functions =================

// 9) Rewrite this function expression as an arrow function:
//    let multiply = function(a, b) {
//        return a * b;
//    };

let multiply = (a, b) => a * b;

// 10) Write an arrow function called square that takes one parameter and returns its square.

const square = x => x * x;

// 11) Write an arrow function with no parameters that logs "No parameters here!".

const logMessage = () => {
    console.log("No parameters here!");
};

logMessage();

// 12) Fix the bug: 
    let subtract = (a,b) => {
        return a - b;
    };
    console.log(subtract(10, 5)); // Should log 5


// ================= Mini Project =================
// Create a simple "timer" program with setInterval:
// - Every second, log "Timer: X seconds"
// - After 5 seconds, stop the timer

let seconds = 0;
let timerId;

function startTimer() {
  timerId = setInterval(() => {
    seconds++;
    console.log(`Timer: ${seconds} seconds`);

    if (seconds >= 5) {
      clearInterval(timerId);
      console.log("Timer stopped after 5 seconds.");
    }
  }, 1000); // 1000 milliseconds = 1 second
}

startTimer();