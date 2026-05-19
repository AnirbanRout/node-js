const fs = require("fs");

const user_form = (req, res) => {
  fs.readFile("../html/registration.html", "utf-8", (err, data) => {
    if (err) {
      res.writeHead(200, { "content-type": "text/html" });
      res.write("<h2>internal server error...</h2>");
      res.end();
      return;
    }

    res.writeHead(200, { "content-type": "text/html" });

    res.write(data);
    res.end();
  });
};

module.exports = user_form;
