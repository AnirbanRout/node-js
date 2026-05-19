import { createServer } from "http";
import fs from "fs";

const arg = process.argv;
const port_num = arg[2] || 3400;

const server = createServer((req, res) => {
  fs.readFile("../html/registration.html", "utf-8", (err, data) => {
    if (err) {
      res.writeHead(500, { "content-type": "text/html" });
      res.end("<h2>internal server error...</h2>");
      return;
    }
    res.writeHead(200, { "content-type": "text/html" });
    res.end(data);
  });
});

server.listen(port_num, () => {
  console.log(`server running on port ${port_num}...`);
});
