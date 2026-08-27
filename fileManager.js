
const fs = require("fs");
const logger = require("./modules/logger");

const command = process.argv[2];
const fileName = process.argv[3];

// everything after the file name is treated as the content
const content = process.argv.slice(4).join(" ");

logger.log("File manager started");
console.log("Command  :", command);
console.log("File name:", fileName);
console.log("-----------------------------");

if (!command || !fileName) {
  logger.error("Please give a command and a file name.");
  console.log("Example: node fileManager.js create notes.txt Hello World");
  console.log("Commands: create , read , update , delete");
} else if (command === "create") {
  // writeFile creates a new file, if file already exists it overwrites it
  fs.writeFile(fileName, content + "\n", function (err) {
    if (err) {
      logger.error("Could not create the file. " + err.message);
    } else {
      logger.log("File created successfully --> " + fileName);
    }
  });
} else if (command === "read") {
  fs.readFile(fileName, "utf8", function (err, data) {
    if (err) {
      // this runs when the file does not exist
      logger.error("File not found --> " + fileName);
    } else {
      logger.log("File read successfully. Content is :");
      console.log(data);
    }
  });
} else if (command === "update") {
  // appendFile adds the new text at the end of the old text
  fs.appendFile(fileName, content + "\n", function (err) {
    if (err) {
      logger.error("Could not update the file. " + err.message);
    } else {
      logger.log("File updated successfully --> " + fileName);
    }
  });
} else if (command === "delete") {
  fs.unlink(fileName, function (err) {
    if (err) {
      logger.error("Cannot delete, file does not exist --> " + fileName);
    } else {
      logger.log("File deleted successfully --> " + fileName);
    }
  });
} else {
  logger.error("Invalid command --> " + command);
  console.log("Commands: create , read , update , delete");
}

// this line prints before the file operation finishes
// because fs methods are asynchronous in nature
console.log("-----------------------------");
console.log("(This line printed before file operation completed - async behaviour)");
