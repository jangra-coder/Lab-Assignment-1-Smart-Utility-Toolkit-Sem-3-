s
const http = require("http");
const logger = require("./modules/logger");

const PORT = 3000;

const server = http.createServer(function (req, res) {
  // printing every request in terminal so we can see what is happening
  logger.log("Request came for route : " + req.url);

  res.setHeader("Content-Type", "text/html");

  if (req.url === "/") {
    res.statusCode = 200;
    res.end("<h1>Welcome to Smart Utility Toolkit</h1><p>This is the home page.</p>");
  } else if (req.url === "/about") {
    res.statusCode = 200;
    res.end("<h1>About Page</h1><p>Made by Rahul (2501350043) for Web Dev III lab assignment.</p>");
  } else if (req.url === "/contact") {
    res.statusCode = 200;
    res.end("<h1>Contact Page</h1><p>Email: rahul@example.com</p>");
  } else {
    // any other route means page not found
    res.statusCode = 404;
    logger.error("404 - Route not found : " + req.url);
    res.end("<h1>404 - Page Not Found</h1><p>Please check the URL again.</p>");
  }
});

server.listen(PORT, function () {
  console.log("Server is running on http://localhost:" + PORT);
  console.log("Available routes : /  , /about , /contact");
  console.log("Press Ctrl + C to stop the server");
});
