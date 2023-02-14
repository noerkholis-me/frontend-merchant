// Scripts for firebase and firebase messaging
// eslint-disable-next-line no-undef
importScripts(
  "https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js"
);
// eslint-disable-next-line no-undef
importScripts(
  "https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js"
);

// Initialize the Firebase app in the service worker by passing the generated config
// eslint-disable-next-line vars-on-top
var firebaseConfig = {
  apiKey: "AIzaSyDUoq04uCHWLIQ4BFDj0U2e1ZexLw0FmUM",
  authDomain: "sandbox-5cd2f.firebaseapp.com",
  projectId: "sandbox-5cd2f",
  storageBucket: "sandbox-5cd2f.appspot.com",
  messagingSenderId: "752778506275",
  appId: "1:752778506275:web:156ca989fc437dc6f20196",
  measurementId: "G-RN5JCHQ5XB",
};

// eslint-disable-next-line no-undef
firebase.initializeApp(firebaseConfig);

// Retrieve firebase messaging
// eslint-disable-next-line vars-on-top, no-undef
var messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  console.log("Received background messages ", payload);

  // eslint-disable-next-line vars-on-top
  var notificationTitle = payload.notification.title;
  // eslint-disable-next-line vars-on-top
  var notificationOptions = {
    body: payload.notification.body,
  };

  // eslint-disable-next-line no-restricted-globals
  self.registration.showNotification(notificationTitle, notificationOptions);
  // eslint-disable-next-line no-restricted-globals
});
