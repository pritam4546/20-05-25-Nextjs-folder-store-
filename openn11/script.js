// function cretreToaster(config){
//     const toaster = document.createElement('div');

// }console.log(""0)

console.log("hey1");
console.log("hey2");
setTimeout(() => {
  console.log("hey3");
}, 2000);
setTimeout(() => {
  console.log("hey3");
}, 4000);
console.log("hey4");
console.log("hey5");
function kutchdeerbad(val) {
  setTimeout(() => {
    console.log(val);
  }, Math.floor(Math.random() * 5) * 1000);
}
kutchdeerbad("pritam");
function open7(a) {
  setTimeout(() => {
    console.log(a);
  }, Math.floor(Math.random() * 5) * 1000);
}
open7("kunal");
function open1(a) {
  setTimeout(() => {
    console.log(a);
  }, Math.floor(Math.random() * 5) * 1000);
}
open1("raj");
function open2(a) {
  setTimeout(() => {
    console.log(a);
  }, Math.floor(Math.random() * 5) * 1000);
}
open2("rahul");
function open3(a) {
  setTimeout(() => {
    console.log(a);
  }, Math.floor(Math.random() * 5) * 1000);
}
open3("anil");
function profileLekeAoo(username, cd) {
  setTimeout(() => {
    cd({ _id: 741, username, age: 26, email: "poqw@.com" });
  }, 2000);
}  

profileLekeAoo("pritam", function (data) {
  allPosts(data._id, function (posts) {
    console.log(posts);
  });
});

let pr = new Promise(function (rej, res) {
  setTimeout(() => {
    res("success");
  }, 2000);
});

async function abcd() {
  try {
    let val = await pr;
    console.log(val);
  } catch (err) {
    console.log("error", err);
  }
}

function CreatePencil(name, price, color, company) {
  this.name = name;
  this.price = price;
  this.color = color;
  this.company = company;
  this.wri = function (text) {
    let h2 = document.createElement("h2");
    h2.textContent = text;
    h2.style.color = this.color;
    document.body.append(h2);
    console.log(h2);
  };
}
CreatePencil.prototype.company1 = [741];
let pencil = new CreatePencil("apsara", 20, "yellow", "Doms");
let penci2 = new CreatePencil("DOMS", 25, "RED", "Doms");
// console.log(pencil);
// console.log(penci2);

class User {
  constructor(name, address, username, email, role) {
    this.name = name;
    this.address = address;
    this.username = username;
    this.email = email;
    this.role = "usser";
  }
  write(text) {
    let h1 = document.createElement("h1");
    h1.textContent = `${this.name}: ${text}`;
    document.body.appendChild(h1);
    console.log(h1);
  }
}

User.prototype.username = function (ppp) {
  return this.email;
  console.log(`its ${this.username}`);
};

class Admin extends User {
  constructor(name, address, username, email) {
    super(name, address, username, email);
    this.role = "admin";
  }

  remove() {
    document.querySelectorAll("h1").forEach(function (elem) {
      elem.remove();
    });
  }
}

let u1 = new User("pritam", "gujarat", "pritam21", "pritram@gmail.com");

let u2 = new User(
  "kunal",
  "mumbai",
  "kunal123",
  "kunal@gmail.com",
  "adjhl,hj,h,mn"
);
let u3 = new User("rahul", "delhi", "rahul123", "rahul12@gmail.com");

let a3 = new Admin("aryan", "india", "aryan123", "aryan@gmail.com");

let a4 = new Admin("firoz", "panjab", "firoz234", "firoz2@gmail.com");

let a5 = new Admin("gopal", "bhopal", "gopal123", "gopal3@gmail.com");

let a6 = new Admin("wanda", "rajasthan", "wanda456", "wanda4@gmail.com");

let a7 = new Admin("aditya", "surat", "aditya567", "aditya5@gmail.com");

let a8 = new Admin("david", "gongal", "david678", "david6@gmail.com");

let a9 = new Admin("sanjay", "rajkot", "sanjay789", "sanjay@gmail.com");

let a10 = new Admin("jatin", "mumbai", "jatin890", "jatin8@gmail.com");

let obj = {
  name: "pritam",
  age: "100",
  sayName: function () {
    console.log(`ym name is ${this.name}`);
  },
};

document.querySelector("h5").addEventListener("mouseenter", function () {
  setTimeout(() => {
    alert("dfgddg");
  }, 2000);
  setTimeout(() => {
    alert("openn11");
    // Show the counter in the div containing "openn11"
    const div = document.querySelector("div");
    if (div && div.textContent.includes("openn11")) {
      let counter = div.querySelector(".counter");
      if (!counter) {
        counter = document.createElement("span");
        counter.className = "counter";
        counter.textContent = "1";
        div.appendChild(counter);
      } else {
        counter.textContent = String(Number(counter.textContent) + 1);
      }
    }
  }, 2000);
});

function cretreToaster(config) {}

function abcd() {
  let a = 12;
  return function () {
    b = 42 || a + 40;
  };
}
let fnc = abcd();



let ossbjt = {
  name: "rocket",
  class: 52,
  whyname: function () {
    console.log(this.age);
  },
};
       