importScripts("https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js");

firebase.initializeApp({
  apiKey: "AIzaSyDp58F_Sdf-CrcwUb8ZizIV7zCVEjIB1FI",
  authDomain: "to-chegando-motoboy-24b4a.firebaseapp.com",
  projectId: "to-chegando-motoboy-24b4a",
  storageBucket: "to-chegando-motoboy-24b4a.firebasestorage.app",
  messagingSenderId: "491950036407",
  appId: "1:491950036407:web:46dc22fe2aa3dfdb034432"
});

const messaging = firebase.messaging();

/**
 * Mensagem recebida em background
 */
messaging.setBackgroundMessageHandler(function (payload) {
  console.log('[firebase-messaging-sw.js] Background message ', payload);

  const title = payload.notification?.title || 'ToChegando';
  const options = {
    body: payload.notification?.body || '',
    icon: '/icons/icon-192.png',
    data: payload.data || {}
  };

  return self.registration.showNotification(title, options);
});

/**
 * Clique na notificação
 */
self.addEventListener('notificationclick', function (event) {
  event.notification.close();

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      for (const client of clientList) {
        if ('focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow('/');
      }
    })
  );
});
