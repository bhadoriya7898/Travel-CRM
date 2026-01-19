self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("push", function (event) {
  let data = {};
  if (event.data) {
    data = event.data.json();
  }

  const options = {
    body: data.body,
    icon: "../src/assets/images/logo.png",
    badge: "../src/assets/images/logo.png",
    actions: data.actions,
  };
  event.waitUntil(
    self.registration.showNotification(data.title || "Notification", options)
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  event.waitUntil(self.clients.openWindow(event.action || "/"));
});
