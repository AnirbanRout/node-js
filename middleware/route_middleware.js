import express from "express";

const app = express();

const checkAge = (req, res, next) => {
  if (req.query.age < 18 || !req.query.age) {
    res.send("<h2>invalid request...</h2>");
  } else {
    next();
  }
};

app.get("/", (req, res) => {
  res.send("<h2>Home Page</h2>");
});

app.get("/login", checkAge, (req, res) => {
  res.send("<h2>Login Page</h2>");
});

app.get("/users", (req, res) => {
  res.send("<h2>Users Page</h2>");
});

app.get("/products", (req, res) => {
  res.send("<h2>Products Page</h2>");
});

app.listen(3400, () => {
  console.log("server running on port 3400...");
});
