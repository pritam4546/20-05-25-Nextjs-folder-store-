const express = require("express");
const app = express();
const userModel = require("./models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const Path = require("path");
const cookieParser = require("cookie-parser");
const { hash } = require("crypto");
const user = require("./models/user");
const { error } = require("console");

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(Path.join(__dirname, "public")));
app.use(cookieParser());


app.get("/", (req, res) => {
  res.render("index");
});

app.post("/create", async (req, res) => {
  let { username, email, password, age } = req.body;

  bcrypt.genSalt(10, (err, salt) => {
    bcrypt.hash(password, salt, async (err, hash) => {
      let createduser = await userModel.create({
        username,
        email,
        password: hash,
        age,
      });

      let token = jwt.sign({ email }, "shhhhhhhhhhhhhh");
      res.cookie("token", token);
      res.send(createduser);
    });
  });
});

app.get("/login", (req, res) => {
  res.render("login" ,{ error:  null});
});
app.post("/login", async function (req, res) {
  let user = await userModel.findOne({ email: req.body.email });
  //   console.log(user);

  if (!user) return res.render("login", { error: "somthing went wrong"} );
  console.log(user.password, req.body.password); 

  bcrypt.compare(req.body.password, user.password, function (err, result) {
    if (result){
         let token = jwt.sign({ email: user.email }, "shhhhhhhhhhhhhh");
      res.cookie("token", token);
      res.render ("index");
    }
    else {res.render("login", { error: "no you cant login"})
    };
  });
});

app.get("/logout", function (req, res) {
  res.clearCookie("token", "");
  res.redirect("/");
});



app.listen(3000);
