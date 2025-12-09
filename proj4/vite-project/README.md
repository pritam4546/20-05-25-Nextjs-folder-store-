# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## (req,res)

isko hmm controler bhi bolte hai and iska janarik name callback hai and iska logic bhi hm lod dusri jagha likhte hai saperate folder mai uska name controller hota hai ti giv elogic so alag alfa chiso ko alag alag tarike se alag alag jagha likhte hain , to understand the code

## model

model islye create karte hi keyiki hm user se direct interect kr pai related to data .
then yaha hmm user.model.js name se file create karenge > then fir mongoose ko hm require karenge > then userSchema cereate karenge then and basic chise ko rakhenge for exampel :-

**fullName**
type :- string ,
required :- true

**email**
type :- string ,
required :- true,
unique :- true, > iska matlab iska hmm sirf aakhi unik user create hoga dusra user nahi create ho sakta iska

**password**
type :-string,

noe ther is one more importent thing that is **timestamps** > isme user ka deta kb last time update kiytha isko ye measur karta hai , maintain karta hai. 

then userMOdel creae karke mongoos ke sath connect kr denge then userModel ko export kr lnge.


Bahut accha question hai 🚀
Chalo line by line **detail + reason + importance** samajhte hain is code ka (Node.js + MongoDB + Mongoose).

---

```js
const mongoose = require('mongoose');
```

* **Kya hai:** `mongoose` ko import kar rahe ho.
* **Kaam:** Mongoose ek ODM (Object Data Modeling) library hai jo MongoDB ke sath interact karna easy banati hai.
* **Kyon important:** Direct MongoDB driver use karna complex hota hai. Mongoose schema, validation aur model banake data ko maintain karna easy karta hai.

---

```js
const userSchema = new mongoose.Schema({
```

* **Kya hai:** Ek `Schema` banaya ja raha hai.
* **Kaam:** Schema batata hai ki ek **User document** MongoDB me kaisa dikhna chahiye (structure).
* **Kyon important:** Schema ke bina koi fixed structure nahi hota (MongoDB NoSQL hai). Lekin schema dene se rules lag jaate hain (validation, required fields, types).

---

```js
    fullName: {
        type: String,
        required: true
    },
```

* **Kya hai:** `fullName` naam ka ek field.
* **Kaam:** Iska type `String` hai, aur ye **required** hai (matlab blank nahi chhod sakte).
* **Kyon important:** Ye ensure karega ki koi user bina naam ke create na ho.

---

```js
    email: {
        type: String,
        required: true,
        unique: true,
    },
```

* **Kya hai:** `email` field define ho raha hai.
* **Kaam:**

  * `type: String` → email hamesha string hogi.
  * `required: true` → bina email ke save nahi hoga.
  * `unique: true` → ek hi email dobara database me nahi aa sakta.
* **Kyon important:** Ye ensure karta hai ki har user ka unique email ho (duplicate accounts avoid hote hain).

---

```js
    password: {
        type: String,
    }
```

* **Kya hai:** `password` field.
* **Kaam:** Iska type string hai, but required nahi hai (optional hai).
* **Kyon important:** Har user ke password ko store karne ke liye field. Usually hash karke save karte hain (plain text nahi).

---

```js
},
    {
        timestamps: true
    }
)
```

* **Kya hai:** Schema ke sath ek **options object** diya.
* **Kaam:** `timestamps: true` ka matlab hai ki MongoDB automatically do extra fields add karega:

  * `createdAt` → kab document create hua
  * `updatedAt` → kab last update hua
* **Kyon important:** Ye automatic tracking ke liye useful hai (audit, logs, activity check).

---

```js
const userModel = mongoose.model("user", userSchema);
```

* **Kya hai:** Mongoose model create ho raha hai.
* **Kaam:** `"user"` naam ke collection ke liye ek model ban gaya. Ab tum is `userModel` ka use karke CRUD operations kar sakte ho.

  * `userModel.create()` → naya user banane ke liye
  * `userModel.find()` → users dhoondhne ke liye
* **Kyon important:** Model hi wo object hai jo schema ke rules follow karte hue actual database ke documents ko represent karta hai.

---

```js
module.exports = userModel;
```

* **Kya hai:** `userModel` ko export kar rahe ho.
* **Kaam:** Taaki tum isko kisi bhi file me import karke use kar sako:

  ```js
  const User = require("./models/user");
  ```
* **Kyon important:** Modular programming—alag alag files me reusability aur clean code ke liye.

---

✅ **Summary in simple Hinglish:**

* `mongoose import` → MongoDB ke liye ODM tool.
* `Schema` → rules/structure banata hai document ke liye.
* `fields (fullName, email, password)` → batata hai data ka type aur validation.
* `timestamps` → automatic `createdAt`, `updatedAt`.
* `model` → database se interact karne ka bridge.
* `export` → model ko dusri jagah use karne ke liye.

---

⚡️Ab tum is code ko dekhke easily samajh jaoge ki ye ek **User model** banane ka pura setup hai MongoDB me.
---
---
Bahut badiya 🚀
Tumne ek **auth controller** likha hai jisme **user** aur **food partner** dono ke liye **register / login / logout** ka system bana hai.
Chalo **line by line samajhte hain** taaki lifetime yaad rahe 👇

---

### 1. Imports

```js
const userModel = require("../models/user.model")
const foodPartnerModel = require("../models/foodpartner.model")
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
```

* **userModel / foodPartnerModel** → DB collections ke models.
* **bcryptjs** → password ko hash (encrypt) aur compare karne ke liye.
* **jsonwebtoken (jwt)** → secure token generate karne ke liye, jisse authentication hoti hai.

👉 Importance: Ye sab tools backend auth system banane ke liye zaroori hai.

---

### 2. Register User

```js
async function registerUser(req, res) {
    const { fullName, email, password } = req.body;
```

* **req.body** → frontend se aaya hua data.
* **Destructuring** → directly variables me extract kar liya.

```js
    const isUserAlreadyExists = await userModel.findOne({ email })
```

* Database check kar rahe ho ki same email pehle se hai ya nahi.

```js
    if (isUserAlreadyExists) {
        return res.status(400).json({ message: "User already exists" })
    }
```

* Agar user already hai → error bhej do, aage ka code run na ho.

```js
    const hashedPassword = await bcrypt.hash(password, 10);
```

* Password ko hash (secure) kar diya.
* **10** → salt rounds (jitni zyada, utna secure but slow).

```js
    const user = await userModel.create({
        fullName,
        email,
        password: hashedPassword
    })
```

* User DB me save ho gaya.

```js
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
    res.cookie("token", token)
```

* Ek JWT token generate kiya jisme `id` hai user ki.
* Cookie me store kar diya → taaki browser automatically bhejta rahe next requests ke sath.

```js
    res.status(201).json({
        message: "User registered successfully",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })
}
```

* Success response bheja.
* Password intentionally nahi bheja (security reason).

---

### 3. Login User

```js
async function loginUser(req, res) {
    const { email, password } = req.body;
```

* Login ke liye email + password frontend se aaya.

```js
    const user = await userModel.findOne({ email })
    if (!user) return res.status(400).json({ message: "Invalid email or password" })
```

* Email database me check hua, nahi mila → error.

```js
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(400).json({ message: "Invalid email or password" })
```

* Password compare kiya. Agar galat hai → error.

```js
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
    res.cookie("token", token)
```

* Valid login → JWT token generate, cookie me save.

```js
    res.status(200).json({
        message: "User logged in successfully",
        user: { _id: user._id, email: user.email, fullName: user.fullName }
    })
}
```

* Success response bheja.

---

### 4. Logout User

```js
function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({ message: "User logged out successfully" });
}
```

* Token cookie clear kar diya → user logout ho gaya.

---

### 5. Register Food Partner (similar user jaisa hi hai)

* Fields thode extra hain: `name, email, password, phone, address, contactName`.
* Same steps: check email → hash password → save DB → generate token → send response.

---

### 6. Login Food Partner (same process as user login)

* Email check → password compare → token → response.

---

### 7. Logout Food Partner

```js
function logoutFoodPartner(req, res) {
    res.clearCookie("token");
    res.status(200).json({ message: "Food partner logged out successfully" });
}
```

---

### 8. Exporting All Functions

```js
module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
}
```

* Taaki ye controller dusri files (like routes) me import ho sake.

---

✅ **Summary (Hinglish + Easy Trick):**

1. **Register** → data lo → check karo exists ya nahi → password hash karo → DB me save karo → token do.
2. **Login** → data lo → DB me check karo → password match karo → token do.
3. **Logout** → cookie clear kar do.
4. **Food Partner** → user jaisa hi, bas extra fields ke sath.

👉 Ye pura system ek **Auth Controller** hai jo **User + Food Partner** dono ke accounts ko handle karta hai.

---

⚡️Pro tip: Is code ko yaad rakhne ka best trick hai →
**"Signup = create + hash + token, Login = find + compare + token, Logout = clear token."**

---

