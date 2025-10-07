const { createServer } = require("http");
const fs = require("fs");

// console.log(createServer);

const hostname = "127.0.0.1";

const port = 3000;

const server = createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    fs.readFile("./pages/index.html", "utf-8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/html" });
        res.end("There was an error getting this page");
      } else {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(data);
      }
    });
  }

  if (req.url === "/about" && req.method === "GET") {
    fs.readFile("./pages/about.html", "utf-8", (err, data) => {
      if (err) {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("There was a problem getting the about page");
      } else {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(data);
      }
    });
  }
});

server.listen(port, hostname, () => {
  console.log(`Server is running at http://${hostname}:${port}`);
});
