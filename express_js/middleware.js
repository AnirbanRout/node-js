import express from "express";
import path from "path";

const app = express();

app.use((req, res, next) => {
  console.log("middleware running...");
  next();
});

app.get("/", (req, res) => {
  res.send("home page...");
});

app.listen(3400, () => {
  console.log("server running on port 3400...");
});
