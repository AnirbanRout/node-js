import express from "express";

const app = express();

app.set("view engine", "ejs");
app.set("views", "../views");

app.get("/", (req, res) => {
  res.render("home", {
    name: "isekai cheat magician",
    genre: "isekai",
    eps: 12,
  });
});

app.listen(3400, () => {
  console.log("server running on port 3400...");
});
