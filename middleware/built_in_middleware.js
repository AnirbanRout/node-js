import express from "express";
import path from "path";

const app = express();

//loading css file
app.use(express.static(path.resolve("../public")));

app.get("/", (req, res) => {
  res.send("<h2>Home Page...</h2>");
});

app.get("/register", (req, res) => {
  res.sendFile(path.resolve("../html/registration.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.resolve("../html/login.html"));
});

app.use(express.urlencoded({ extended: false }));

app.post("/submit", (req, res) => {
  res.send(req.body);
});

//fallback method
app.use((req, res) => {
  res.sendFile(path.resolve("../html/error.html"));
});

app.listen(3400, () => {
  console.log("server running on port 3400...");
});
