const http = require("http");

const anime_info = [
  {
    name: "isekai cheat magician",
    genre: "isekai",
    eps: 12,
    year: 2019,
  },
  {
    name: "overlord",
    genre: "magic",
    eps: 36,
    year: 2021,
  },
  {
    name: "solo leveling",
    genre: "dungeon",
    eps: 24,
    year: 2024,
  },
  {
    name: "yuru camp",
    genre: "slice of life",
    eps: 24,
    year: 2023,
  },
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  res.write(JSON.stringify(anime_info));

  res.end();
});

server.listen(3200, () => {
  console.log("server running on port 3200...");
});
