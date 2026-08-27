
const crypto = require("crypto");
const fs = require("fs");
const logger = require("./modules/logger");

// how many times we want to roll the dice
let rolls = Number(process.argv[2]);

if (isNaN(rolls) || rolls < 1) {
  rolls = 3;
}

function rollDice() {
  // randomInt gives a number from 1 to 6 (7 is not included)
  return crypto.randomInt(1, 7);
}

logger.log("Dice game started");
console.log("Rolling the dice " + rolls + " times...");
console.log("-----------------------------");

let total = 0;
let history = "";

for (let i = 1; i <= rolls; i++) {
  const value = rollDice();
  total = total + value;
  console.log("Roll " + i + " --> Dice Rolled: " + value);
  history = history + "Roll " + i + " : " + value + "\n";
}

console.log("-----------------------------");
console.log("Total of all rolls :", total);

// bonus part - saving the dice roll history in a text file
fs.appendFile("diceHistory.txt", history, function (err) {
  if (err) {
    logger.error("Could not save the history file.");
  } else {
    logger.log("Dice history saved in diceHistory.txt");
  }
});
