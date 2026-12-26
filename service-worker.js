
/* MAHAGENCO Colony Complaint App
   Firebase Cloud Messaging Service Worker
*/

importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"
);

importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js"
);

// तुमच्या index.html मधील Firebase Config इथे टाका
firebase.initializeApp({
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
});

const messaging = firebase.messaging();

// Background Notification
messaging.onBackgroundMessage((payload) => {
  console.log("FCM Background Message:", payload);

  const notificationTitle =
    payload.notification?.title || "MAHAGENCO Colony Notice";

  const notificationOptions = {
    body: payload.notification?.body ||
          payload.data?.body ||
          "नवीन सूचना प्रकाशित झाली आहे.",
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    data: {
      url: payload.data?.url || "/"
    }
  };

  // Notification payload असल्यास Firebase ते हाताळू शकते.
  // Data-only message असल्यास येथे Notification दाखवा.
  if (!payload.notification) {
    return self.registration.showNotification(
      notificationTitle,
      notificationOptions
    );
  }
});

// Notification वर क्लिक केल्यावर App उघडा
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const targetUrl = event.notification.data?.url || "/";

  event.waitUntil(
    clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          return client.focus();
        }
      }

      return clients.openWindow(targetUrl);
    })
  );
});

