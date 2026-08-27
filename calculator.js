
const logger = require("./modules/logger");

logger.log("Calculator program started");

// process.argv[0] = node path, [1] = file path, so our inputs start from index 2
const operation = process.argv[2];
const num1 = Number(process.argv[3]);
const num2 = Number(process.argv[4]);

console.log("Operation entered :", operation);
console.log("Numbers entered   :", num1, num2);
console.log("-----------------------------");

// first check if user actually gave the numbers or not
if (isNaN(num1) || isNaN(num2)) {
  logger.error("Please enter valid numbers.");
  console.log("Example: node calculator.js add 10 5");
} else {
  let result;

  switch (operation) {
    case "add":
      result = num1 + num2;
      console.log("Result :", result);
      break;

    case "sub":
      result = num1 - num2;
      console.log("Result :", result);
      break;

    case "mul":
      result = num1 * num2;
      console.log("Result :", result);
      break;

    case "div":
      // division by zero is not possible so checking it
      if (num2 === 0) {
        logger.error("Cannot divide a number by zero.");
      } else {
        result = num1 / num2;
        console.log("Result :", result);
      }
      break;

    // extra operations (bonus part)
    case "mod":
      result = num1 % num2;
      console.log("Result :", result);
      break;

    case "power":
      result = Math.pow(num1, num2);
      console.log("Result :", result);
      break;

    default:
      logger.error("Invalid operation --> " + operation);
      console.log("Available operations : add, sub, mul, div, mod, power");
  }
}

console.log("-----------------------------");
logger.log("Calculator program finished");
