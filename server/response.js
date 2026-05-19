const http = require("http");

const anime_name = "isekai cheat magician";

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.write(`
    <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Anime Wiki</title>
</head>
<body>

    <div>
        <h2>Anime Wiki!!</h2>
        <input type="text" name="" id="anime_name" value="search for anime name">
        <input type="button" value="Search">
    </div>

    <div>
        <h3>Anime details:</h3>
        <p>Name:${anime_name}</p>
    </div>
    
</body>
</html>
    `);
  res.end();
});

server.listen(2000, () => {
  console.log("server running on port 2000...");
});
