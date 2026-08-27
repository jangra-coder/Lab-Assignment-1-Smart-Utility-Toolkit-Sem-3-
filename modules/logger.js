// Custom logger module (bonus - added timestamp)
// Roll No: 2501350043

function getTime() {
  const now = new Date();
  return now.toLocaleTimeString();
}

function log(message) {
  console.log("[" + getTime() + "] LOG: " + message);
}

function error(message) {
  console.log("[" + getTime() + "] ERROR: " + message);
}

module.exports = {
  log: log,
  error: error
};
