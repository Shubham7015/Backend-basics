//const fs = require('fs');// taking fs module 
 //const fs = require('fs/promises');


// // // creating file 
// // fs.writeFile('hello.js',"console.log(hello javascript)" ,(err)=>{
// //     if(err){
// //         console.log(err);
// //     }
// //     console.log("file created successfully");
// // }) ;

// // // add into existing file 
// // fs.appendFile("hello.txt"," app kese ho ",(err)=>{
// //     if(err){
// //         console.log(err);
// //     }
// //     console.log("file appended successfully");
// // })


// fs.rename("hello.txt","hey.txt",(err)=>{
//     if(err){
//         console.log(err);
//     }
//     console.log("file renamed successfully");
// })


// fs.copyFile('hey.txt',"./copy/copied.txt",(err)=>{
//     if(err) {
//         console.log(err);
//     }
//     console.log("file copied successfully");
// })


// fs.mkdir("./new",(err)=>{
//     if(err){
//         console.log(err);
//     }
//     console.log("folder created successfully");
// })

// fs.rm("./copy",{recursive:true},(err)=>{
//     if(err){
//         console.log(err);
//     }
//     console.log("folder deleted successfully");
// })

// fs.unlink('hello.js',(err)=>{
//     if(err){
//         console.log(err.message);
//     }
//     console.log("file deleted successfully");
// })


// for reading a file from another directory 

const fs = require("fs/promises");
const path = require("path");

async function readFileFromAnotherDir() {
  try {
    const filePath = path.join(__dirname, "..", "creationserver", "http.js");
    const data = await fs.readFile(filePath, "utf8");
    console.log(data);
  } catch (err) {
    console.error(err.message);
  }
}

readFileFromAnotherDir();


