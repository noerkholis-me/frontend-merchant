// Scripts for firebase and firebase messaging
// eslint-disable-next-line no-undef
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
// eslint-disable-next-line no-undef
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');


// Initialize the Firebase app in the service worker by passing the generated config
// eslint-disable-next-line vars-on-top
var firebaseConfig = {
  apiKey: "AIzaSyDm0brjRi-8V6fa98XFdNfCGBLXVeBmF_k",
  authDomain: "first-cloud-messaging-d0d2b.firebaseapp.com",
  projectId: "first-cloud-messaging-d0d2b",
  storageBucket: "first-cloud-messaging-d0d2b.appspot.com",
  messagingSenderId: "558789874172",
  appId: "1:558789874172:web:f1f1e7f0324be813ece279",
  measurementId: "G-W201GNG96F"
};

// eslint-disable-next-line no-undef
firebase.initializeApp(firebaseConfig);

// Retrieve firebase messaging
// eslint-disable-next-line vars-on-top, no-undef
var messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  
  console.log('Received background messages ', payload);

 
// eslint-disable-next-line vars-on-top
  var notificationTitle = payload.notification.title;
  // eslint-disable-next-line vars-on-top
  var notificationOptions = {
    body: payload.notification.body,
  };

  // eslint-disable-next-line no-restricted-globals
  self.registration.showNotification(notificationTitle,
    notificationOptions);
  // eslint-disable-next-line no-restricted-globals
});
