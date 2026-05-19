const http = require("http");

const server = http.createServer((req, res) => {
  res.write("<h1>hello world!!</h1>");
  res.end("server running...");
});

server.listen(3000, () => {
  console.log("server running on port 3000...");
});
