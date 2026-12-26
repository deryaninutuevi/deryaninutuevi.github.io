// Bildirime dokununca siteyi öne getirir
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window" }).then(p => p.length ? p[0].focus() : clients.openWindow("./")));
});
