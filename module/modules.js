console.log("----------");
console.log();

console.log("modules in node-js:");

const fs = require("fs");

fs.writeFile("anime.txt", "anime name:isekai cheat magician", (err) => {
  if (err) {
    console.log("error:" + err);
    return;
  }
  console.log("file created successfully...");
});

console.log();

const os = require("os");

console.log(os.platform());
console.log(os.hostname());
console.log(os.cpus());

console.log();
console.log("----------");
