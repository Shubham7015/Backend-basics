const express = require("express");
const path = require("path");

const app = express();

// parsers for form
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// to serve static files or public files
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs"); // to use ejs
// routes
app.get("/", (req, res) => {
  res.render("index"); // res.render is used for rendering index.ejs file
});
// dynamic routing
app.get("/profile/:name", (req, res) => {
  //: for dynamic names
  res.send("profile page of " + req.params.name); // req.params.name for dynamic names
});

app.get("/author/:name/:age", (req, res) => {
  //: for dynamic names
  res.send(
    "profile page of " + req.params.name + " and age is " + req.params.age,
  ); // req.params.name for dynamic names
});

app.listen(3000, () => {
  console.log("Running.....");
});
