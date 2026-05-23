import express from "express";
import morgan from "morgan";

const app = express();

app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("<h2>Home Page</h2>");
});

app.listen(3400, () => {
  console.log("server running on port 3400...");
});
