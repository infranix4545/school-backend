// const admin = require("firebase-admin");
const serviceAccount = require("./school_firebase.json");
// // Initialize Firebase Admin
// if (!admin.apps.length) {
//   admin.initializeApp({
//     credential: admin.credential.cert(serviceAccount),
//   });
// }
// // Get a reference to the Firebase Messaging service

// module.exports = admin 
// firebase.js
const admin = require("firebase-admin");
// const serviceAccount = require("./path/to/serviceAccountKey.json");

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

module.exports = admin;
