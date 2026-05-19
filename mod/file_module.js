const path = require("path");
const file_name = "../files/anime.txt";

console.log();

console.log("path module:");
console.log(path.extname(file_name)); //extension name
console.log(path.dirname(file_name)); //directory name
console.log(path.basename(file_name)); //file name

console.log();

console.log(path.resolve("files", "anime.txt")); //absolute path
console.log(path.isAbsolute(file_name)); //checks if the path is absolute or not

console.log();

console.log("global constants:");

console.log(__dirname); //current dir name
console.log(__filename); //current file name

console.log();
