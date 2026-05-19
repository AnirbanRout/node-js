const http = require("http");
const fs = require("fs");
const queryString = require("querystring");

const arg = process.argv;
const port_num = arg[2] || 3400;

const server = http.createServer((req, res) => {
  fs.readFile("../html/registration.html", "utf-8", (err, data) => {
    if (err) {
      res.writeHead(500, { "content-type": "text/html" });
      res.end("<h2>internal server error...</h2>");
      return;
    }

    if (req.url === "/") {
      res.writeHead(201, { "content-type": "text/html" });
      res.write(data);
    } else if (req.url === "/submit" && req.method === "POST") {
      let data_body = [];

      req.on("data", (chunk) => {
        data_body.push(chunk);
      });

      req.on("end", () => {
        let raw_data = Buffer.concat(data_body).toString();
        let final_data = queryString.parse(raw_data);
        console.log(raw_data);
        console.log(final_data);

        res.writeHead(200, { "content-type": "text/plain" });
        res.write("data page:");

        res.write(`\nname:${final_data.username}`);
        res.write(`\npassword:${final_data.password}`);

        let stored_data = JSON.stringify(final_data);

        //sync
        fs.writeFileSync("../files/info.txt", stored_data, "utf-8");
        console.log("file created successfully...");

        //async
        fs.writeFile("./files/info2.txt", stored_data, "utf-8", (err) => {
          if (err) {
            console.log("failed to write file...");
            return;
          }
          console.log("file created successfully...");
        });

        res.end();
      });
    }
  });
});

server.listen(port_num, () => {
  console.log(`server running on port ${port_num}...`);
});
