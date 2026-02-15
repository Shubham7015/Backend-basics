const express = require("express");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken') ;

const app = express();

// Middleware to parse JSON and URL-encoded request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware to parse cookies from the request headers
app.use(cookieParser());

/**
 * Root route: Demonstrates password hashing using bcrypt.
 * Also contains commented-out code for setting a cookie.
 */
// app.get("/", (req, res) => {
//   // Example of setting a cookie (commented out)
//   // res.cookie("name", "shubham", {
//   //   maxAge: 1000 * 60 * 60 * 24 * 7, // 1 week
//   //   httpOnly: true, // Prevents client-side JS access
//   //   secure: true, // Ensures cookie is sent over HTTPS only
//   //   sameSite: "strict", // Prevents CSRF by restricting cross-site requests
//   // });
//   // res.send("cookie set");

//   // Generate a salt and hash a string
//   bcrypt.genSalt(10, (err, salt) => {
//     bcrypt.hash("shubham", salt, (err, hash) => {
//       if (err) return res.status(500).send("Error hashing password");
//       res.send(hash);
//     });
//   });
// });

/**
 * Hash route: Demonstrates comparing a plain text string with a stored hash.
 */
// app.get('/hash', (req, res) => {
//   const storedHash = "$2b$10$pboPSYZ71XU3tCd3BfjJx.ejDJL0aLLhb1IsbIvy1uHsvi6RJYMQK";
//   bcrypt.compare('shubham', storedHash, (err, result) => {
//     if (err) return res.status(500).send("Error comparing hashes");
//     res.send(result); // Returns true if match, false otherwise
//   });
// });

/**
 * Read Cookie route: Demonstrates how to access cookies sent by the client.
 */
// app.get("/readcookie", (req, res) => {
//   // Access cookies via req.cookies thanks to cookie-parser
//   console.log(req.cookies);
//   res.send(`cookie value is ${JSON.stringify(req.cookies)}`);
// });

app.get('/',(req,res)=>{
    jwt.sign({email:"shubham9@gmail.com"},"secretkey",(err,token)=>{
        if(err) return res.status(500).send("Error generating token");
        res.cookie("token",token) ;
        res.send(token);
    })
})

app.get('/read',(req,res)=>{
  let data =  jwt.verify(req.cookies.token,"secretkey")
  console.log(data);
  res.send(data)
})

// Start the Express server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
