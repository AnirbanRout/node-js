import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.send("<h2>Home Page</h2>");
});

app.get("/users", (req, res) => {
  res.send("<h2>Users Page</h2>");
});

app.get("/error", (req, res) => {
  const error = new Error("");
  error.status = 404;
});

//---------error handling middleware-------------
app.use((error, req, res, next) => {
  res.status(error.status || 500).send("try again after some time...");
});

app.listen(3400, () => {
  console.log("server running on port 3400...");
});
