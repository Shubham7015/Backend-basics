const http = require('http');

const server = http.createServer((req,res)=>{
    res.end("hello world");
})

server.listen(3000,()=>{
    console.log("server started on port 3000");
})
// https://localhost:3000 