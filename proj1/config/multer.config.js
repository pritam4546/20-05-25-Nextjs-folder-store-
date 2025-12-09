const multer = require("multer");
const firebaseStorage = require("multer-firebase-storage");
const firebase = require("./firebase.config");
const serviceAccount = require("../drive-151ae-firebase-adminsdk-fbsvc-e80eba9682.json");

const storage = firebaseStorage({
  credentials: firebase.credential.cert(serviceAccount),
  bucketName: "drive-151ae.appspot.com",
}); 

const upload = multer({
  storage: storage,
});

module.exports = upload;
