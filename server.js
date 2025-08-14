const http = require("http");
const fs = require("fs");
const path = require("path");

const hostname = "127.0.0.1";
const port = 8080;

const server = http.createServer((req, res) => {
  // Create a full URL object (needs a base for relative URLs)
  const myURL = new URL(req.url, `http://${req.headers.host}`);
  const pathname = myURL.pathname;

  let filePath;

  switch (pathname) {
    case "/":
    case "/index":
      filePath = path.join(__dirname, "index.html");
      break;
    case "/about":
      filePath = path.join(__dirname, "about.html");
      break;
    case "/contact-me":
      filePath = path.join(__dirname, "contact-me.html");
      break;
    default:
      filePath = path.join(__dirname, "404.html");
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/html" });
      res.end("<h1>500 - Internal Server Error</h1>");
      return;
    }

    res.writeHead(filePath.includes("404.html") ? 404 : 200, { "Content-Type": "text/html" });
    res.end(content);
  });
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
