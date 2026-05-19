const http = require("http");
const user_form = require("./user_form");
const form_submit = require("./form_submit");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    user_form(req, res);
  } else if (req.url === "/submit") {
    form_submit(req, res);
  }
});

server.listen(3000, () => {
  console.log("server running on port 3000...");
});
