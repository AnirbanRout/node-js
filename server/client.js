const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");

  if (req.url == "/") {
    res.write("<h2>home page</h2>");
  } else if (req.url == "/register") {
    res.write("<h2>registration page</h2>");
  } else if (req.url == "/login") {
    res.write("<h2>login page</h2>");
  } else {
    res.write("<h2>other page</h2>");
  }

  res.end();
});

server.listen(2000, () => {
  console.log("server running on port 2000...");
});
