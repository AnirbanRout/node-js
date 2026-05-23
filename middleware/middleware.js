import express from "express";

const app = express();

//------------------middleware------------
app.use((req, res, next) => {
  if (req.query.num % 2 !== 0) {
    res.send("<h2>access denied...</h2>");
  } else {
    next();
  }
});

app.use((req, res, next) => {
  const user_ip = req.socket.remoteAddress;
  if (user_ip.includes("192.168.0.105")) {
    res.send("<h2>invalid access request...</h2>");
  } else {
    next();
  }
});

app.get("/", (req, res) => {
  res.send("<h2>Home Page</h2>");
});

app.listen(3400, () => {
  console.log("server running on port 3400...");
});
