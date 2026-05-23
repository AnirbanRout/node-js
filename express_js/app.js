import express from "express";
import { home } from "../pages/home.js";
import { submit } from "../pages/submit.js";
import { register } from "../pages/register.js";

const app = express();

app.get("/", (req, res) => {
  res.send(home());
});

app.get("/register", (req, res) => {
  res.send(register());
});

app.post("/submit", (req, res) => {
  res.send(submit());
});

app.listen(5000, () => {
  console.log("server running on port 5000...");
});
