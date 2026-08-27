
// importing our own modules using require()
const check = require("./modules/isEven");
const logger = require("./modules/logger");

logger.log("Module demo started");

console.log("Checking single numbers :");
console.log("Is 10 even ? -->", check.isEven(10));
console.log("Is 7 even ?  -->", check.isEven(7));
console.log("Is 7 odd ?   -->", check.isOdd(7));

console.log("");
console.log("Now checking a list of numbers using loop :");

const numbers = [1, 2, 5, 8, 11, 14, 20];

// reusing the same module function inside a loop
for (let i = 0; i < numbers.length; i++) {
  if (check.isEven(numbers[i])) {
    console.log(numbers[i] + " is Even");
  } else {
    console.log(numbers[i] + " is Odd");
  }
}

logger.log("Module demo finished");
