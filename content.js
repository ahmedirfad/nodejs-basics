const fs = require("fs");

const content = "Hello, this content is written using Node.js fs module.";

fs.writeFile("example.txt", content, (err) => {
    if (err) {
        console.log("Error writing file:", err);
    } else {
        console.log("File written successfully");
    }
});