// Custom module - isEven
// Roll No: 2501350043

function isEven(num) {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

function isOdd(num) {
  return !isEven(num);
}

// exporting both functions so other files can use them
module.exports = {
  isEven: isEven,
  isOdd: isOdd
};
