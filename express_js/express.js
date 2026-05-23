import express from "express";
import { anime } from "../function/anime.js";

anime();

const app = express();

app.get("/", (req, res) => {
  res.send("<h2>home page</h2>");
});

app.get("/product", (req, res) => {
  res.send("<h2>product page</h2>");
});

app.get("/service", (req, res) => {
  res.send("<h2>service page</h2>");
});

app.get("/contact", (req, res) => {
  res.send("<h2>contact page</h2>");
});

app.listen(3400, () => {
  console.log("server running on port 3400...");
});
