const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  //--function to load error page----------

  const loaderrorpage = () => {
    res.writeHead(500, { "content-type": "text/html" });
    fs.readFile("../html/error.html", "utf-8", (err, errordata) => {
      res.end(errordata);
    });
    return;
  };

  //--function to load pages----------------
  const loadpages = (bodydata) => {
    fs.readFile("../html/header.html", "utf-8", (err, headerdata) => {
      if (err) {
        loaderrorpage();
        return;
      }

      fs.readFile("../html/footer.html", "utf-8", (err, footerdata) => {
        if (err) {
          loaderrorpage();
          return;
        }

        res.writeHead(200, { "content-type": "text/html" });
        res.end(headerdata + bodydata + footerdata);
      });
    });
  };

  //-----------------home page----------------------

  if (req.url === "/") {
    const path = "../html/home.html";

    fs.readFile(path, "utf-8", (err, homedata) => {
      if (err) {
        loaderrorpage();
        return;
      }
      loadpages(homedata);
    });
  }

  //---------------products page------------------------
  else if (req.url === "/products") {
    const path = "../html/products.html";

    fs.readFile(path, "utf-8", (err, homedata) => {
      if (err) {
        loaderrorpage();
        return;
      }
      loadpages(homedata);
    });
  }

  //---------------services page------------------------
  else if (req.url === "/services") {
    const path = "../html/services.html";

    fs.readFile(path, "utf-8", (err, homedata) => {
      if (err) {
        loaderrorpage();
        return;
      }
      loadpages(homedata);
    });
  }

  //---------------contacts page------------------------
  else if (req.url === "/contacts") {
    const path = "../html/contact.html";

    fs.readFile(path, "utf-8", (err, homedata) => {
      if (err) {
        loaderrorpage();
        return;
      }
      loadpages(homedata);
    });
  }

  //---------------css page------------------------
  else if (req.url === "/css/home.css") {
    const path = "../css/home.css";

    fs.readFile(path, "utf-8", (err, data) => {
      if (err) {
        loaderrorpage();
        return;
      }

      res.writeHead(200, { "content-type": "text/css" });
      res.end(data);
    });
  }
});

server.listen(3400, () => {
  console.log("server running on port 3400...");
});
