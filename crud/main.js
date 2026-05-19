const fs = require("fs");

//create
// fs.writeFileSync("../files/file2.txt", "hello world", "utf-8");

//delete
// fs.unlinkSync("../files/fil1.txt");

//read
// const data = fs.readFileSync("../files/info.txt", "utf-8");
// console.log(data);

//update
// fs.appendFileSync(
//   "../files/file2.txt",
//   "\nanime:isekai cheat magician",
//   "utf-8",
// );

const operation = process.argv[2];
const path = process.argv[3];
const data = process.argv[4];

const full_path = `../files/${path}.txt`;

switch (operation) {
  case "write":
    fs.writeFileSync(full_path, data, "utf-8");
    console.log("file created successfully...");
    break;

  case "read":
    const read_data = fs.readFileSync(full_path, "utf-8");
    console.log(read_data);
    break;

  case "delete":
    fs.unlinkSync(full_path);
    console.log("file deleted...");
    break;

  case "update":
    fs.appendFileSync(full_path, data, "utf-8");
    console.log("file data updated...");
    break;

  default:
    console.log("incorrect operation...");
    break;
}
