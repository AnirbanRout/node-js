const http = require("http");

const arg = process.argv;
const port_num = arg[2] || 3000;

const server = http.createServer((req, res) => {
  res.end("server response...");
});

server.listen(port_num, () => {
  console.log(`server running on port ${port_num}...`);
});
