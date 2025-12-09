// const { ifError } = require("assert");
// const { listeners } = require("process");

// document.querySelector("ul");
// ul.addEventListener("click", function () {
//   alert("your clicked on ul");
// });
// document.querySelector("li");
// li.addEventListener("click", function () {
//   alert("your clicked on li");
// });
// document.querySelector("ul");
// ul.addEventListener("click", function (detls) {
//   detls.target.style.lineHeight = "line-throw";
// });
// doucument.querySelector("c");
// doucument.querySelector("b");
// doucument.querySelector("a");
// doucument.querySelector("butn");
// butn.addEventListener("click", function () {
//   console.log("button clicked");
// });
// a.addEvenytListener("click", function () {
//   console.log("click a");
// });
// b.addEventListener("click", function () {
//   console.log("click b");
// });
function createToaster() {
  return function () {
    let div = document.createElement("div");
    div.className = `toaster toaster--${type}`;
    div.textContent = Notification;
    document.body.appendChild(div);
  };
}

let obj1 = {
  name: "pritam",
  age: 26,
};
function abcd() {
  console.log(this, a, b, c);
}

let fanc = abcd.bind(obj, 1, 2, 3);
 let obj  = {
  name: "rock",
  age: 21,  
 }
 let then = function(){
  console.log(this, a, b, c);  
 } 
 let fnc = abcd.bind(obj, 1,2,3);
 format.reset(){
 renderUi: function(){
  this.user.foreach(user){
    const card = documnt.createElement("div");
    card.className = "bg-white p-4 rounded shadow";
    const h1 = document.createElement("h1");
    h1.ckassname = "text-xl font-bold mb-2";
  }
 } 
 const http = require('http')

  const server = http.createServer((req, res)=>{
    res.end ('hello world')
  })

  const http = require('http')

  const server =  http.createServer((req, res) =>{
 res.end('hello woorld')
  } ) 

  const http1 = require('http')

  const server1 = http1.createServer((req, res )=> {
    res.end('hello world1')
  })   

  
 }

