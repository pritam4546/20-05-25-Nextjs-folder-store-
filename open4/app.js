const express = require("express");
const { read } = require("fs");
const path = require("path");
const app = express();
const userModel = require("./models/user");

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index");
});
app.get("/read", async (req, res) => {
  let users = await userModel.find();
  res.render("read", { users });
});

app.post("/create", async (req, res) => {ljn
  let { name, email, image } = req.body;
  let createuser = await userModel.create({
    name,
    email,
    image,
  });
  res.send(createuser);
});

app.get("/delete/:id", async (req, res) => {
  await userModel.findByIdAndDelete({_id: req.params.id});
  res.redirect("/read");
});

app.listen(3000);
