let queryString = require("querystring");

const form_submit = (req, res) => {
  let data = [];

  req.on("data", (chunks) => {
    data.push(chunks);
  });

  req.on("end", () => {
    let raw_data = Buffer.concat(data).toString();
    let real_data = queryString.parse(raw_data);
    console.log(real_data);

    res.writeHead(200, { "content-type": "text/html" });

    res.write("<h2>user details:</h2>");
    res.write(`<p>username:${real_data.username}</p>`);
    res.write(`<p>password:${real_data.password}</p>`);

    res.end();
  });
};

module.exports = form_submit;
