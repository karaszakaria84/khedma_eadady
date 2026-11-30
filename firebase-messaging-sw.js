/* Firebase Cloud Messaging background service worker */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCBt-gE8jh0Rq8s94LckD7dTzHweR0D628",
  authDomain: "alnotta-ro7eya.firebaseapp.com",
  projectId: "alnotta-ro7eya",
  storageBucket: "alnotta-ro7eya.firebasestorage.app",
  messagingSenderId: "1015052087592",
  appId: "1:1015052087592:web:51af59d6da38566032201d"
});

const messaging = firebase.messaging();
messaging.onBackgroundMessage(payload => {
  const title = (payload.notification && payload.notification.title) || 'النوتة الروحية';
  const options = {
    body: (payload.notification && payload.notification.body) || 'عندك إشعار جديد من الخدمة.',
    data: { url: self.registration.scope }
  };
  return self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || self.registration.scope;
  event.waitUntil((async () => {
    const windows = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of windows) {
      if ('focus' in client) {
        await client.focus();
        if ('navigate' in client) await client.navigate(targetUrl);
        return;
      }
    }
    if (clients.openWindow) await clients.openWindow(targetUrl);
  })());
});
