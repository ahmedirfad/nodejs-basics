// const path = require("path")
// const fs = require("fs");

// const user = "Iyad"
// // fs.writeFile(path.join(__dirname, "/api", "api.txt"),`UserName: ${user}`, (err) => {
// //     if(err) throw err;
// // })

// // fs.appendFile(path.join(__dirname, "/api", "api.txt"),`\nUserName: ${user}`, (err) => {
// //     if(err) throw err;
// // })

// fs.readFile(path.join(__dirname, "/api", "api.txt"),"utf-8", (err, data) => {
//     if(err) throw err;
//     console.log(data);
    
// })


// const EventEmitter = require("events");

// const emitter = new EventEmitter();

// emitter.on("message", (data) => {
//     console.log(data.text);
    
// })
// emitter.emit("message", {text : "User logged"})