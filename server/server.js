const http = require("http");

http
  .createServer((req, res) => {
    res.write("<h1>Anime World!!</h1>");
    res.end("response from server...");
  })
  .listen(4800);

http
  .createServer((req, res) => {
    res.end("second server...");
  })
  .listen(3000);
