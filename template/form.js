import express from "express";

const app = express();

app.set("view engine", "ejs");
app.set("views", "../views");

app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.send("<h2>Home Page</h2>");
});

app.get("/add-user", (req, res) => {
  res.render("add_user");
});

app.post("/submit-user", (req, res) => {
  console.log(req.body);
  res.render("submit_user", req.body);
});

app.get("/animes", (req, res) => {
  const anime_genres = ["action", "isekai", "martial arts", "slice of life"];
  const anime_names = [
    "demon slayer",
    "isekai cheat magician",
    "martial master",
    "yuru camp",
  ];
  res.render("animeList", {
    an_genre: anime_genres,
    an_names: anime_names,
    isongoing: false,
  });
});

app.listen(3400, () => {
  console.log("server running on port 3400...");
});
