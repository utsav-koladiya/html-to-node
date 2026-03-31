const express = require("express");
const path = require("path");

const app = express();


app.set("view engine", "ejs");


app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {      
  res.render("index");
});

app.get("/menu", (req, res) => {
  res.render("menu");
});

app.get("/about", (req, res) => {
  res.render("about");
});

app.get("/book", (req, res) => {
  res.render("book");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});