// let arr = [1, 2, 3, 4];
// let bff = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,13];
// let all = [ ]
// arr.forEach(function (val) {
//   console.log(val + " hello");
// });
// bff.forEach(function (va) {
//   console.log(va * 24000);
// });

// let newrr = arr.map(function (val) {
//   console.log(val * 5);
// });

// let newbff = bff.map(function (val) {
//   console.log(val * 36);
//   return val * 36;
// });

// let ans = bff.filter(function (val) {
//   if (val < 3) {
//     return true;
//   } else return false;
// });
// console.log(ans);
// let ans2 = bff.find(function (val) {

//   if (val > 11) {
//     return true;
//   } else return false;
// });
// console.log(ans2);
//  const express = require ('express')
//  const app = express()
//   app.get("/", function (req, res) { res.send("we learn Express.js")

//   })
//   app.listen(3000)
//   const express = require ('express')
//   const app = express()
//   app.get ("/", function (req, res) {res.send("we learn express.js")})

const express = require("express");
const app = express();

app.usee(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
 
app.get("/", function (req, res) {
  res.render("chal raha hai");
}); 
 
app.listen(3000, function () {
  console.log("tuis running");
}) 
