const fs = require("fs");

fs.writeFile("review.txt", "Hello This is a new file", (err)=>{
    if(err) throw err;
    console.log("File written succesfully");
})

fs.writeFile("review1.txt", "Hello This is another file", (err)=>{
    if(err) throw err;
    console.log("File written succesfully");
})

fs.readFile("review.txt", "utf-8", (err,data) => {
    if(err){
        console.log("file not found")
    }else{
        console.log(fs.writeFile("review1.txt", "Hello  This is another file"))
    }
})