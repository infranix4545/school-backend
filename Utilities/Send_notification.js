// var FCM = require("fcm-node")
const admin = require("firebase-admin");
const serviceAccount = require("./school_firebase.json");
// Initialize Firebase Admin
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}
// Get a reference to the Firebase Messaging service
const messaging = admin.messaging();

const SendNotification = (name, message, fcm_id) => {
  const messages = {
    notification: {
      title: name,
      body: message,
    },
    token: fcm_id,
  };
  messaging
    .send(messages)
    .then((response) => {
      if (response) {
        console.log("Successfully sent with response: ", response);
      }
    })
    .catch((error) => {
      console.log("Error sending message:", error);
    });
};

// export default SendNotification;
module.exports = SendNotification;
