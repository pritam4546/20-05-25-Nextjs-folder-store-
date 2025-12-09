const Firebase = require("firebase-admin");
const serviceAccount = require("../drive-151ae-firebase-adminsdk-fbsvc-e80eba9682.json");

const firebase = Firebase.initializeApp({
  credential: Firebase.credential.cert(serviceAccount),
  storageBucket: "drive-151ae.appspot.com",
});

module.exports = Firebase;
