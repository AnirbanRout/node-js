import express from "express";
import { getPath } from "./path.js";
import path from "path";

const app = express();

const abs_path = path.resolve("../public");
app.use(express.static(abs_path));

app.get("/", (req, res) => {
  res.sendFile(getPath("/home.html"));
});

app.get("/register", (req, res) => {
  res.sendFile(getPath("/registration.html"));
});

app.get("/products", (req, res) => {
  res.sendFile(getPath("/products.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(getPath("/services.html"));
});

app.get("/contacts", (req, res) => {
  res.sendFile(getPath("/contact.html"));
});

app.get("/anime", (req, res) => {
  res.sendFile(getPath("/anime.html"));
});

app.use((req, res) => {
  res.sendFile(getPath("/error.html"));
});

app.listen(6200, () => {
  console.log("server running on port 6200...");
});
