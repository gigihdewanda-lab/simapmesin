// Service worker minimal agar SIMAPMESIN bisa di-install sebagai aplikasi.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* teruskan ke jaringan */ });
